import React from 'react'
import { View, Text, StyleSheet, Pressable } from 'react-native'
import { useRouter } from 'expo-router'

export default function Learn(){
  const router = useRouter()
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Aulas</Text>
      <Text style={styles.text}>Aqui você encontrará aulas fáceis para aprender a usar o celular.</Text>
      <Pressable style={styles.back} onPress={() => router.back()}>
        <Text style={styles.backText}>Voltar</Text>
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
})
