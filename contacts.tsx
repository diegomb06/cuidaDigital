import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet, Pressable, FlatList, TouchableOpacity, Alert } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useRouter } from 'expo-router'
import { useAccessibility } from '../context/AccessibilityContext'

export default function Contacts(){
  const router = useRouter()
  const { settings } = useAccessibility()
  const [savedContacts, setSavedContacts] = useState<Array<any>>([])
  const STORAGE_KEY = '@cuidadigital_fav_contacts'

  useEffect(()=>{
    // carregar contatos salvos
    AsyncStorage.getItem(STORAGE_KEY).then(data=>{
      if(data){
        try{ setSavedContacts(JSON.parse(data)) }catch(e){}
      }
    })
  },[])

  async function saveContacts(next:Array<any>){
    try{ await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)) }catch(e){}
  }

  function removeSaved(id:string){
    Alert.alert('Remover', 'Deseja remover este contato?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Remover', style: 'destructive', onPress: ()=>{
        const next = savedContacts.filter(s=>s.id !== id)
        setSavedContacts(next); saveContacts(next)
      } }
    ])
  }
  
  // abre a tela de seleção de contatos
  return (
    <View style={[styles.container, settings.highContrast ? { backgroundColor: '#000' } : {}]}>
      <Text style={[styles.title, settings.highContrast ? { color: '#fff' } : {}, { fontSize: 24 * (settings.textSize === 'large' ? 1.15 : settings.textSize === 'small' ? 0.9 : 1) }]}>Contatos Familiares</Text>
      <Text style={[styles.text, settings.highContrast ? { color: '#ddd' } : {}, { fontSize: 16 * (settings.textSize === 'large' ? 1.1 : settings.textSize === 'small' ? 0.9 : 1) }]}>Lista de contatos importantes aparecerá aqui.</Text>

      <Pressable style={[styles.addButton, settings.largeButtons ? { paddingVertical: 14 } : {}, settings.highContrast ? { backgroundColor: '#05b1cb' } : {}]} onPress={()=> router.push('/contacts/picker')}>
        <Text style={[styles.addButtonText, { fontSize: 16 * (settings.textSize === 'large' ? 1.05 : settings.textSize === 'small' ? 0.9 : 1) }]}>Adicionar contato</Text>
      </Pressable>

      <FlatList
        data={savedContacts}
        keyExtractor={item=>item.id}
        ListEmptyComponent={() => <Text style={{color:'#666', marginTop:12}}>Nenhum contato salvo.</Text>}
        renderItem={({item})=> (
          <TouchableOpacity style={[styles.contactItem, settings.highContrast ? { borderBottomColor: '#222' } : {}]} onLongPress={()=> removeSaved(item.id)}>
            <Text style={[styles.contactName, { fontSize: 16 * (settings.textSize === 'large' ? 1.1 : settings.textSize === 'small' ? 0.9 : 1) }, settings.highContrast ? { color: '#fff' } : {}]}>{item.name}</Text>
            <Text style={[styles.contactPhone, { fontSize: 14 * (settings.textSize === 'large' ? 1.05 : settings.textSize === 'small' ? 0.9 : 1) }, settings.highContrast ? { color: '#ddd' } : {}]}>{(item.phones && item.phones[0] && item.phones[0].number) || ''}</Text>
          </TouchableOpacity>
        )}
        style={{width:'100%', marginTop:12}}
      />

      <Pressable style={[styles.back, settings.largeButtons ? { paddingVertical: 14 } : {}, settings.highContrast ? { backgroundColor: '#05b1cb' } : {}]} onPress={() => router.back()}>
        <Text style={[styles.backText, { fontSize: 16 * (settings.textSize === 'large' ? 1.05 : settings.textSize === 'small' ? 0.9 : 1) }]}>Voltar</Text>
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
  addButton: { marginTop: 12, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8, backgroundColor: '#06a9c5' },
  addButtonText: { color: '#fff', fontWeight: '700' },
  contactItem: { padding: 12, borderBottomWidth: 1, borderColor: '#eef6f8' },
  contactName: { fontSize: 16, fontWeight: '600' },
  contactPhone: { fontSize: 14, color: '#666', marginTop: 4 }
})
