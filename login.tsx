import React, { useState } from 'react'
import { View, Text, TextInput, StyleSheet, Pressable, Alert, KeyboardAvoidingView, Platform } from 'react-native'
import { useRouter } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useAccessibility } from '../context/AccessibilityContext'

export default function Login(){
  const router = useRouter()
  const { settings } = useAccessibility()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleLogin(){
    // Sem cadastro: apenas valida campos e direciona para a página principal
    if(!email.trim() || !password.trim()){
      Alert.alert('Atenção', 'Preencha email e senha para continuar')
      return
    }

    // Aqui você poderia chamar uma API; por enquanto apenas navega e substitui a rota
    router.replace('/home')
  }

  async function handleGuest(){
    Alert.alert(
      'Entrar sem login',
      'Você entrará no app sem cadastro. Deseja continuar?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Continuar', onPress: async () => {
            try{
              await AsyncStorage.setItem('@cuidadigital_guest', 'true')
            }catch(e){
              // se AsyncStorage não estiver disponível, apenas continue
            }
            router.replace('/home')
          }
        }
      ],
      { cancelable: true }
    )
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, settings.highContrast ? { backgroundColor: '#000' } : {}]}
    >
      <View style={styles.box}>
        <Text style={[styles.title, settings.highContrast ? { color: '#fff' } : {}, { fontSize: 24 * (settings.textSize === 'large' ? 1.15 : settings.textSize === 'small' ? 0.9 : 1) }]}>Entrar</Text>

        <TextInput
          style={[styles.input, { fontSize: 16 * (settings.textSize === 'large' ? 1.05 : settings.textSize === 'small' ? 0.9 : 1) }, settings.highContrast ? { backgroundColor: '#111', color: '#fff', borderColor: '#333' } : {}]}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          textContentType="emailAddress"
        />

        <TextInput
          style={[styles.input, { fontSize: 16 * (settings.textSize === 'large' ? 1.05 : settings.textSize === 'small' ? 0.9 : 1) }, settings.highContrast ? { backgroundColor: '#111', color: '#fff', borderColor: '#333' } : {}]}
          placeholder="Senha"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          textContentType="password"
        />

        <Pressable style={[styles.button, settings.largeButtons ? { paddingVertical: 16 } : {}, settings.highContrast ? { backgroundColor: '#05b1cb' } : {}]} onPress={handleLogin} accessibilityRole="button">
          <Text style={[styles.buttonText, { fontSize: 18 * (settings.textSize === 'large' ? 1.05 : settings.textSize === 'small' ? 0.9 : 1) }]}>Entrar</Text>
        </Pressable>

        <Pressable
          style={[styles.guestButton, settings.largeButtons ? { paddingVertical: 18 } : {}, settings.highContrast ? { backgroundColor: '#ff9f1c' } : {}]}
          onPress={handleGuest}
          accessibilityRole="button"
          accessibilityLabel="Entrar sem login"
          accessibilityHint="Entra no aplicativo sem precisar criar conta"
        >
          <Text style={[styles.guestButtonText, { fontSize: 18 * (settings.textSize === 'large' ? 1.05 : settings.textSize === 'small' ? 0.9 : 1) }]}>Entrar sem login</Text>
        </Pressable>

        <Text style={[styles.small, settings.highContrast ? { color: '#ddd' } : {}, { fontSize: 12 * (settings.textSize === 'large' ? 1.05 : settings.textSize === 'small' ? 0.9 : 1) }]}>Entre com seu email e senha cadastrado.</Text>
      </View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    padding: 24
  },
  box: {
    backgroundColor: '#f8f9fb',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center'
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#e3e6ea',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
    backgroundColor: '#fff'
  },
  button: {
    backgroundColor: '#05b1cb',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 6
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 18
  },
  small: {
    marginTop: 12,
    fontSize: 12,
    color: '#6b6f76',
    textAlign: 'center'
  }
  ,
  guestButton: {
    marginTop: 12,
    backgroundColor: '#ff9f1c',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center'
  },
  guestButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700'
  }
})
