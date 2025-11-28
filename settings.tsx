import React from 'react'
import { View, Text, StyleSheet, Pressable, Switch } from 'react-native'
import { useRouter } from 'expo-router'
import { useAccessibility } from '../context/AccessibilityContext'

export default function Settings(){
  const router = useRouter()
  const { settings, setSettings } = useAccessibility()

  function testTts(){
    try{
      // require dinâmico para evitar erro quando expo-speech não estiver instalado
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const _speech = require('expo-speech') as any
      if(_speech && typeof _speech.speak === 'function') _speech.speak('Esta é uma demonstração de texto para fala.', { rate: settings.ttsRate })
    }catch(e){}
  }

  const scale = settings.textSize === 'large' ? 1.15 : settings.textSize === 'small' ? 0.9 : 1
  return (
    <View style={[styles.container, settings.highContrast ? { backgroundColor: '#000' } : {}]}>
      <Text style={[styles.title, settings.highContrast ? { color: '#fff' } : {}, { fontSize: 24 * scale }]}>Configurações</Text>
      <Text style={[styles.text, settings.highContrast ? { color: '#ddd' } : {}, { fontSize: 16 * scale }]}>Ajuste preferências do aplicativo aqui.</Text>

      <View style={styles.row}>
        <Text style={styles.rowLabel}>Tamanho do texto</Text>
        <View style={{flexDirection:'row'}}>
          <Pressable style={[styles.sizeBtn, settings.textSize==='small' && styles.sizeBtnActive]} onPress={()=>setSettings({ textSize: 'small' })}><Text>Pequeno</Text></Pressable>
          <Pressable style={[styles.sizeBtn, settings.textSize==='medium' && styles.sizeBtnActive]} onPress={()=>setSettings({ textSize: 'medium' })}><Text>Médio</Text></Pressable>
          <Pressable style={[styles.sizeBtn, settings.textSize==='large' && styles.sizeBtnActive]} onPress={()=>setSettings({ textSize: 'large' })}><Text>Grande</Text></Pressable>
        </View>
      </View>

      <View style={styles.row}>
        <Text style={styles.rowLabel}>Alto contraste</Text>
        <Switch value={settings.highContrast} onValueChange={(v)=>setSettings({ highContrast: v })} />
      </View>

      <View style={styles.row}>
        <Text style={styles.rowLabel}>Reduzir animações</Text>
        <Switch value={settings.reduceMotion} onValueChange={(v)=>setSettings({ reduceMotion: v })} />
      </View>

      <View style={styles.row}>
        <Text style={styles.rowLabel}>Botões grandes</Text>
        <Switch value={settings.largeButtons} onValueChange={(v)=>setSettings({ largeButtons: v })} />
      </View>

      <View style={styles.row}>
        <Text style={styles.rowLabel}>Ler mensagens (TTS)</Text>
        <Switch value={settings.ttsEnabled} onValueChange={(v)=>setSettings({ ttsEnabled: v })} />
      </View>

      <View style={styles.row}>
        <Text style={styles.rowLabel}>Velocidade da fala</Text>
        <View style={{flexDirection:'row'}}>
          <Pressable style={[styles.sizeBtn, settings.ttsRate<0.9 && styles.sizeBtnActive]} onPress={()=>setSettings({ ttsRate: 0.8 })}><Text>Devagar</Text></Pressable>
          <Pressable style={[styles.sizeBtn, Math.abs(settings.ttsRate-1.0)<0.01 && styles.sizeBtnActive]} onPress={()=>setSettings({ ttsRate: 1.0 })}><Text>Normal</Text></Pressable>
          <Pressable style={[styles.sizeBtn, settings.ttsRate>1.1 && styles.sizeBtnActive]} onPress={()=>setSettings({ ttsRate: 1.2 })}><Text>Rápido</Text></Pressable>
        </View>
      </View>

      <Pressable style={[styles.testButton, settings.largeButtons ? { paddingVertical: 14 } : {}, settings.highContrast ? { backgroundColor: '#05b1cb' } : {}]} onPress={testTts}><Text style={{color:'#fff'}}>Testar fala</Text></Pressable>

      <Pressable style={[styles.back, settings.largeButtons ? { paddingVertical: 14 } : {}, settings.highContrast ? { backgroundColor: '#05b1cb' } : {}]} onPress={() => router.back()}>
        <Text style={[styles.backText, { fontSize: 16 * scale }]}>Voltar</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, color: '#05b1cb' },
  text: { fontSize: 16, textAlign: 'center' },
  back: { marginTop: 20, padding: 12, borderRadius: 8, backgroundColor: '#05b1cb' },
  backText: { color: '#fff', fontWeight: '600' }
  ,
  row: { width: '100%', paddingVertical: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowLabel: { fontSize: 16 },
  sizeBtn: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 6, borderWidth: 1, borderColor: '#e6eef0', marginLeft: 6 },
  sizeBtnActive: { backgroundColor: '#eefafc' },
  testButton: { marginTop: 14, backgroundColor: '#05b1cb', padding: 10, borderRadius: 8, alignItems: 'center' }
})
