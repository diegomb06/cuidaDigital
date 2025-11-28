import React, { useState, useEffect, useRef } from 'react'
import { View, Text, StyleSheet, TextInput, Pressable, FlatList, KeyboardAvoidingView, Platform, TouchableOpacity, Alert, ScrollView } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { getResponse, suggestedQuestions } from '../lib/chatbot'
import * as Constants from 'expo-constants'
import { getSuggestionsByEmbedding } from '../lib/semantic'
import { useAccessibility } from '../context/AccessibilityContext'

type Message = { id: string, sender: 'user' | 'bot', text: string }

export default function Chatbot(){
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const { settings } = useAccessibility()
  const scale = settings.textSize === 'large' ? 1.2 : settings.textSize === 'small' ? 0.9 : 1

  const STORAGE_KEY = '@cuidadigital_chat_history'
  const [showSidebar, setShowSidebar] = useState(false)

  useEffect(()=>{
    // carregar histórico salvo
    AsyncStorage.getItem(STORAGE_KEY).then(data=>{
      if(data){
        try{
          const parsed = JSON.parse(data)
          setMessages(parsed)
        }catch(e){
          // ignore
        }
      }else{
        // mensagem inicial
        setMessages([{ id: '1', sender: 'bot', text: 'Olá! Sou o assistente do Cuida Digital. Posso ajudar com perguntas como: "Como acessar o site gov?" ou "Como aumentar o brilho do celular?"' }])
      }
    })
  }, [])

  async function saveMessages(nextMessages: Message[]){
    try{
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextMessages))
    }catch(e){
      // não bloquear a UX se falhar
    }
  }

  // Voice / Speech state
  const [isRecording, setIsRecording] = useState(false)
  const [isRecognizing, setIsRecognizing] = useState(false) // web
  const [isPlaying, setIsPlaying] = useState(false)
  const recordingRef = useRef<any>(null)
  const soundRef = useRef<any>(null)
  const recognitionRef = useRef<any>(null)

  function send(text: string){
    if(!text.trim()) return
    const userMsg = { id: String(Date.now()), sender: 'user' as const, text }
    setMessages(prev => {
      const next = [...prev, userMsg]
      saveMessages(next)
      return next
    })

    // resposta do bot
    setTimeout(()=>{
      const botText = getResponse(text)
      const botMsg = { id: String(Date.now()+1), sender: 'bot' as const, text: botText }
      setMessages(prev => {
        const next = [...prev, botMsg]
        saveMessages(next)
        // falar a resposta para melhor acessibilidade (use require dinâmico)
        try{
          if(settings.ttsEnabled){
            // expo-speech pode não estar instalado em todos os ambientes
            // require em tempo de execução evita erro de import quando ausente
            // eslint-disable-next-line @typescript-eslint/no-var-requires
            const _speech = require('expo-speech') as any
            if(_speech && typeof _speech.speak === 'function') _speech.speak(botText, { rate: settings.ttsRate || 1.0 })
          }
        }catch(e){}
        return next
      })
    }, 600)
  }
  function handleSend(){
    send(input)
    setInput('')
  }

  function toggleSidebar(){
    setShowSidebar(v=>!v)
  }

  // Sugestões mais avançadas: tentamos semântica (OpenAI) e caimos para Jaccard local
  function tokenize(text: string){
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .replace(/[?!.(),]/g,'')
      .split(/\s+/)
      .filter(Boolean)
  }

  function jaccard(a: string[], b: string[]){
    const setA = new Set(a)
    const setB = new Set(b)
    let inter = 0
    for(const x of setA) if(setB.has(x)) inter++
    const union = new Set([...setA, ...setB]).size
    return union === 0 ? 0 : inter/union
  }

  // função síncrona fallback (Jaccard + heurísticas)
  function getSuggestionsSync(): string[]{
    const lastUser = [...messages].reverse().find(m=>m.sender === 'user')?.text || ''
    const lastBot = [...messages].reverse().find(m=>m.sender === 'bot')?.text || ''
    const context = (lastUser + ' ' + lastBot).trim()
    if(!context) return suggestedQuestions.slice(0,5)

    const ctxTokens = tokenize(context)
    const scored = suggestedQuestions.map(q=>{
      const qt = q.replace(/[?!.]/g,'')
      const qTokens = tokenize(qt)
      let score = jaccard(ctxTokens, qTokens)
      for(const t of ctxTokens){ if(q.toLowerCase().includes(t)) score += 0.15 }
      const firstCtx = ctxTokens[0]
      if(firstCtx && q.toLowerCase().startsWith(firstCtx)) score += 0.2
      return { q, score }
    })
    scored.sort((a,b)=>b.score - a.score)
    const top = scored.filter(s=>s.score>0).slice(0,5).map(s=>s.q)
    if(top.length > 0) return top
    return suggestedQuestions.slice(0,5)
  }

  // state para sugestões (assincrona: tenta semântica se houver API key)
  const [suggestions, setSuggestions] = useState<string[]>(() => getSuggestionsSync())

  useEffect(()=>{
    let mounted = true
    async function compute(){
      const lastUser = [...messages].reverse().find(m=>m.sender === 'user')?.text || ''
      const lastBot = [...messages].reverse().find(m=>m.sender === 'bot')?.text || ''
      const context = (lastUser + ' ' + lastBot).trim()
      // tentar chave em Constants.extra ou variável de ambiente
      const anyC = (Constants as any) || {}
      const cfg = (anyC.manifest && anyC.manifest.extra) || (anyC.expoConfig && anyC.expoConfig.extra) || {}
      const apiKey = cfg.OPENAI_API_KEY || (typeof process !== 'undefined' && process.env && process.env.OPENAI_API_KEY)
      if(apiKey && context){
        try{
          const sem = await getSuggestionsByEmbedding(context, suggestedQuestions, apiKey, 5)
          if(mounted && sem && sem.length) { setSuggestions(sem); return }
        }catch(e){
          // falha semântica: cair para sync
        }
      }
      if(mounted) setSuggestions(getSuggestionsSync())
    }
    compute()
    return ()=>{ mounted = false }
  }, [messages])

  function SuggestionBar({items}:{items:string[]}){
    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.suggestionBar} contentContainerStyle={{paddingHorizontal:12}}>
        {items.map(i=> (
          <TouchableOpacity key={i} style={[styles.suggChip, settings.highContrast ? { backgroundColor: '#222' } : {}, settings.largeButtons ? { paddingVertical: 12 } : {}]} onPress={()=>{ send(i); setInput('') }}>
            <Text style={[styles.suggText, settings.highContrast ? { color: '#fff' } : {}, { fontSize: 14 * scale }]}>{i}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    )
  }

 
  function startWebRecognition(){
    const win = (window as any)
    const SpeechRecognition = win.SpeechRecognition || win.webkitSpeechRecognition
    if(!SpeechRecognition){
      Alert.alert('Reconhecimento de voz não disponível', 'Seu navegador não suporta reconhecimento de voz. Tente digitar ou use outro dispositivo.')
      return
    }
    const recog = new SpeechRecognition()
    recog.lang = 'pt-BR'
    recog.interimResults = true
    recog.maxAlternatives = 1
    recognitionRef.current = recog
    setIsRecognizing(true)
    let interim = ''
    recog.onresult = (event: any) => {
      interim = ''
      for(let i=0;i<event.results.length;i++){
        interim = event.results[i][0].transcript
      }
      setInput(interim)
      if(event.results[0].isFinal){
        setIsRecognizing(false)
        recog.stop()
        send(interim)
        setInput('')
      }
    }
    recog.onerror = (e: any)=>{
      setIsRecognizing(false)
      Alert.alert('Erro de reconhecimento', String(e.error || e.message || e))
    }
    recog.start()
  }

  // Native recording using expo-av
  async function startRecording(){
    try{
      // require dinamicamente para evitar erro de build quando pacote não instalado
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const _expoAv = require('expo-av') as any
      const _Audio = _expoAv && _expoAv.Audio
      if(!_Audio){
        throw new Error('expo-av não disponível')
      }
      await _Audio.requestPermissionsAsync()
      await _Audio.setAudioModeAsync({ allowsRecordingIOS: true, playsInSilentModeIOS: true })
      const recording = new _Audio.Recording()
      await recording.prepareToRecordAsync(_Audio.RECORDING_OPTIONS_PRESET_HIGH_QUALITY)
      await recording.startAsync()
      recordingRef.current = recording
      setIsRecording(true)
    }catch(e){
      Alert.alert('Erro', 'Não foi possível iniciar a gravação.')
    }
  }

  async function stopRecording(){
    try{
      const recording = recordingRef.current
      if(!recording) return
      await recording.stopAndUnloadAsync()
      const uri = recording.getURI()
      recordingRef.current = null
      setIsRecording(false)
      // oferecer reprodução e instruções para transcrição
      Alert.alert('Gravação finalizada', 'A gravação foi salva no dispositivo. Deseja reproduzir?', [
        { text: 'Não' },
        { text: 'Reproduzir', onPress: ()=> playUri(uri || '') }
      ])
    }catch(e){
      setIsRecording(false)
      Alert.alert('Erro', 'Não foi possível finalizar a gravação corretamente.')
    }
  }

  async function playUri(uri: string){
    try{
      if(!uri) return
      if(soundRef.current){
        await soundRef.current.unloadAsync()
        soundRef.current = null
      }
      // require dinamicamente expo-av
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const _expoAv = require('expo-av') as any
      const _Audio = _expoAv && _expoAv.Audio
      if(!_Audio || !_Audio.Sound){
        throw new Error('expo-av.Sound não disponível')
      }
      const { sound } = await _Audio.Sound.createAsync({ uri })
      soundRef.current = sound
      setIsPlaying(true)
      sound.setOnPlaybackStatusUpdate((status: any)=>{
        if(status.isLoaded && status.didJustFinish){
          setIsPlaying(false)
        }
      })
      await sound.playAsync()
    }catch(e){
      setIsPlaying(false)
      Alert.alert('Erro', 'Não foi possível reproduzir a gravação.')
    }
  }
  async function clearHistory(){
    Alert.alert('Limpar histórico', 'Deseja realmente apagar o histórico de conversas?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Apagar', style: 'destructive', onPress: async ()=>{
        try{ await AsyncStorage.removeItem(STORAGE_KEY) }catch(e){}
        setMessages([{ id: String(Date.now()), sender: 'bot', text: 'Olá! Sou o assistente do Cuida Digital. Posso ajudar com perguntas como: "Como acessar o site gov?" ou "Como aumentar o brilho do celular?"' }])
      } }
    ])
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.flex}>
      <View style={[styles.container, settings.highContrast ? { backgroundColor: '#000' } : {}]}>
        <View style={styles.headerRow}>
          <Text style={[styles.header, settings.highContrast ? { backgroundColor: '#000', color: '#fff' } : {}, { fontSize: 18 * scale }]}>Assistente Cuida Digital</Text>
          <TouchableOpacity onPress={toggleSidebar} style={[styles.historyToggle, settings.largeButtons ? { paddingVertical: 12 } : {}, settings.highContrast ? { backgroundColor: '#05b1cb' } : {}]} accessibilityRole="button">
            <Text style={{color:'#fff', fontWeight:'700'}}>{showSidebar ? 'Fechar' : 'Histórico'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.mainRow}>
          <View style={styles.mainContent}>
            <FlatList
          data={messages}
          keyExtractor={m=>m.id}
          renderItem={({item})=> (
            <View style={[styles.bubble, item.sender === 'user' ? styles.userBubble : styles.botBubble, settings.highContrast ? (item.sender === 'user' ? { backgroundColor: '#0b6370' } : { backgroundColor: '#111' }) : {}]}>
              <Text style={[styles.bubbleText, { fontSize: 16 * scale }, settings.highContrast ? { color: '#fff' } : (item.sender === 'user' ? styles.userText : styles.botText)]}>{item.text}</Text>
            </View>
          )}
          contentContainerStyle={{padding: 12}}
        />

            <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 12}}>
          <View style={{flex:1}}>
            <Text style={{color:'#6b6f76', fontSize:12}}>Perguntas sugeridas</Text>
          </View>
          
          </View>

            

            <SuggestionBar items={suggestions} />

            <View style={styles.inputRow}>
          <TextInput
            style={[styles.input, { fontSize: 16 * scale, height: 44 * (scale) }]}
            placeholder="Escreva sua pergunta..."
            placeholderTextColor={settings.highContrast ? '#bbb' : undefined}
            value={input}
            onChangeText={setInput}
            onSubmitEditing={handleSend}
            returnKeyType="send"
          />
          <Pressable style={[styles.sendButton, settings.largeButtons ? { paddingVertical: 14 } : {}, settings.highContrast ? { backgroundColor: '#05b1cb' } : {}]} onPress={handleSend} accessibilityRole="button">
            <Text style={[styles.sendText, { fontSize: 15 * scale }]}>Enviar</Text>
          </Pressable>
        </View>
          </View>

          {/* Sidebar / histórico */}
          {showSidebar && (
            <View style={[styles.sidebar, settings.highContrast ? { backgroundColor: '#000', borderLeftColor: '#222' } : {}]}>
              <Text style={[styles.sidebarTitle, settings.highContrast ? { color: '#fff', backgroundColor: '#000', borderBottomColor: '#222' } : {}]}>Histórico de conversas</Text>
              <ScrollView contentContainerStyle={{padding:8}}>
                {messages.length === 0 && <Text style={{color:'#666'}}>Sem histórico</Text>}
                {messages.map(m=> (
                  <TouchableOpacity key={m.id} style={[styles.historyItem, settings.highContrast ? { borderBottomColor: '#222' } : {}]} onPress={()=>{
                    // ao tocar, coloca o texto no input para reusar
                    setInput(m.text)
                    setShowSidebar(false)
                  }}>
                    <Text style={{fontSize:12, color:'#888'}}>{m.sender === 'user' ? 'Você' : 'Assistente'}</Text>
                    <Text numberOfLines={2} style={{fontSize:14}}>{m.text}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}
        </View>
      </View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, backgroundColor: '#fff' },
  header: { padding: 14, backgroundColor: '#05b1cb', color: '#fff', fontWeight: '700', fontSize: 18, textAlign: 'center' } as any,
  bubble: { marginVertical: 6, padding: 12, borderRadius: 12, maxWidth: '85%' },
  botBubble: { backgroundColor: '#f1f7f8', alignSelf: 'flex-start' },
  userBubble: { backgroundColor: '#05b1cb', alignSelf: 'flex-end' },
  bubbleText: { fontSize: 16 },
  botText: { color: '#22333b' },
  userText: { color: '#fff' },
  inputRow: { flexDirection: 'row', padding: 10, borderTopWidth: 1, borderColor: '#eee', alignItems: 'center' },
  input: { flex: 1, height: 44, borderWidth: 1, borderColor: '#e3e6ea', borderRadius: 8, paddingHorizontal: 12, marginRight: 8, fontSize: 16 },
  sendButton: { backgroundColor: '#05b1cb', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8 },
  sendText: { color: '#fff', fontWeight: '700' },
  suggestions: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12, paddingBottom: 8, justifyContent: 'center' },
  suggButton: { backgroundColor: '#eefafc', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 20, margin: 6 },
  suggText: { color: '#05b1cb', fontWeight: '600' }
  ,
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  historyToggle: { backgroundColor: '#05b1cb', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, marginRight: 10 },
  mainRow: { flex: 1, flexDirection: 'row' },
  mainContent: { flex: 1 },
  sidebar: { width: 260, backgroundColor: '#fbfdfe', borderLeftWidth: 1, borderColor: '#e6eef0' },
  sidebarTitle: { padding: 12, fontWeight: '700', backgroundColor: '#f5fbfc', borderBottomWidth: 1, borderColor: '#e6eef0' },
  historyItem: { padding: 10, borderBottomWidth: 1, borderColor: '#f0f5f6' }
  ,
  suggestionBar: { maxHeight: 54, marginVertical: 8 },
  suggChip: { backgroundColor: '#eefafc', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 20, marginRight: 8 }
})
