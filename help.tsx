import React from 'react'
import { View, Text, StyleSheet, Pressable, Linking, Alert } from 'react-native'
import { useRouter } from 'expo-router'
import { useAccessibility } from '../context/AccessibilityContext'

export default function Help(){
  const router = useRouter()
  const { settings } = useAccessibility()
  return (
    <View style={[styles.container, settings.highContrast ? { backgroundColor: '#000' } : {}]}>
      <Text style={[styles.title, settings.highContrast ? { color: '#fff' } : {}, { fontSize: 24 * (settings.textSize === 'large' ? 1.15 : settings.textSize === 'small' ? 0.9 : 1) }]}>Ajuda Rápida</Text>
      <Text style={[styles.text, settings.highContrast ? { color: '#ddd' } : {}, { fontSize: 16 * (settings.textSize === 'large' ? 1.1 : settings.textSize === 'small' ? 0.9 : 1) }]}>Ligue para um contato de emergência ou veja instruções úteis.</Text>
      <Pressable style={[styles.back, {backgroundColor:'#ff4d4d', marginTop:16}, settings.largeButtons ? { paddingVertical: 16 } : {}, settings.highContrast ? { backgroundColor: '#ff4d4d' } : {}]} onPress={() => { Linking.openURL('tel:190').catch(()=> Alert.alert('Erro', 'Não foi possível iniciar a chamada')) }}>
        <Text style={[styles.backText, { fontSize: 16 * (settings.textSize === 'large' ? 1.05 : settings.textSize === 'small' ? 0.9 : 1) }]}>Ligar Polícia (190)</Text>
      </Pressable>
      <Pressable style={[styles.back, {backgroundColor:'#ff8c00', marginTop:8}, settings.largeButtons ? { paddingVertical: 16 } : {}, settings.highContrast ? { backgroundColor: '#ff8c00' } : {}]} onPress={() => { Linking.openURL('tel:192').catch(()=> Alert.alert('Erro', 'Não foi possível iniciar a chamada')) }}>
        <Text style={[styles.backText, { fontSize: 16 * (settings.textSize === 'large' ? 1.05 : settings.textSize === 'small' ? 0.9 : 1) }]}>Ligar Ambulância (192)</Text>
      </Pressable>
      <Pressable style={[styles.back, {backgroundColor:'#d9534f', marginTop:8}, settings.largeButtons ? { paddingVertical: 16 } : {}, settings.highContrast ? { backgroundColor: '#d9534f' } : {}]} onPress={() => { Linking.openURL('tel:193').catch(()=> Alert.alert('Erro', 'Não foi possível iniciar a chamada')) }}>
        <Text style={[styles.backText, { fontSize: 16 * (settings.textSize === 'large' ? 1.05 : settings.textSize === 'small' ? 0.9 : 1) }]}>Ligar Bombeiros (193)</Text>
      </Pressable>
      <Pressable style={[styles.back, settings.largeButtons ? { paddingVertical: 14 } : {}, settings.highContrast ? { backgroundColor: '#05b1cb' } : {}]} onPress={() => router.back()}>
        <Text style={[styles.backText, { fontSize: 16 * (settings.textSize === 'large' ? 1.05 : settings.textSize === 'small' ? 0.9 : 1) }]}>Voltar</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, color: '#ff4d4d' },
  text: { fontSize: 16, textAlign: 'center' },
  back: { marginTop: 20, padding: 12, borderRadius: 8, backgroundColor: '#05b1cb' },
  backText: { color: '#fff', fontWeight: '600' }
})
