import React from 'react'
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native'
import { useRouter } from 'expo-router'
import { MaterialCommunityIcons, FontAwesome5, Ionicons } from '@expo/vector-icons'
import { useAccessibility } from '../context/AccessibilityContext'

export default function Home(){
  const router = useRouter()
  const { settings } = useAccessibility()
  const iconColor = settings.highContrast ? '#fff' : '#05b1cb'
  const helpIconColor = settings.highContrast ? '#fff' : '#ff4d4d'
  return (
    <SafeAreaView style={[styles.safe, settings.highContrast ? { backgroundColor: '#000' } : {}]}>
      <StatusBar barStyle={settings.highContrast ? 'light-content' : 'dark-content'} backgroundColor={settings.highContrast ? '#000' : styles.header.backgroundColor} />
      <View style={[styles.header, settings.highContrast ? { backgroundColor: '#000' } : {}]}>
        <Text style={[styles.headerTitle, { fontSize: 18 * (settings.textSize === 'large' ? 1.15 : settings.textSize === 'small' ? 0.9 : 1) }, settings.highContrast ? { color: '#fff' } : {}]}>Cuida Digital</Text>
      </View>

      <View style={styles.container}>
        <Text style={[styles.greeting, { fontSize: 22 * (settings.textSize === 'large' ? 1.2 : settings.textSize === 'small' ? 0.9 : 1) }, settings.highContrast ? { color: '#fff' } : {}]}>Bem vindo(a)! 👋</Text>

        <View style={styles.grid}>
          <TouchableOpacity style={[styles.card, settings.largeButtons ? { paddingVertical: 22 } : {} , settings.highContrast ? { backgroundColor: '#111' } : {}]} accessibilityRole="button" onPress={() => router.push('/learn')}>
            <MaterialCommunityIcons name="book-open-page-variant" size={36} color={iconColor} />
            <Text style={[styles.cardText, { fontSize: 14 * (settings.textSize === 'large' ? 1.1 : settings.textSize === 'small' ? 0.9 : 1) }, settings.highContrast ? { color: '#fff' } : {}]}>Aprenda a{"\n"}Usar o celular</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.card, settings.largeButtons ? { paddingVertical: 22 } : {}, settings.highContrast ? { backgroundColor: '#111' } : {}]} accessibilityRole="button" onPress={() => router.push('/contacts')}>
            <FontAwesome5 name="users" size={34} color={iconColor} />
            <Text style={[styles.cardText, { fontSize: 14 * (settings.textSize === 'large' ? 1.1 : settings.textSize === 'small' ? 0.9 : 1) }, settings.highContrast ? { color: '#fff' } : {}]}>Contatos{"\n"}Familiares</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.card, settings.largeButtons ? { paddingVertical: 22 } : {}, settings.highContrast ? { backgroundColor: '#111' } : {}]} accessibilityRole="button" onPress={() => router.push('/help')}>
            <Ionicons name="help-circle" size={36} color={helpIconColor} />
            <Text style={[styles.cardText, { fontSize: 14 * (settings.textSize === 'large' ? 1.1 : settings.textSize === 'small' ? 0.9 : 1) }, settings.highContrast ? { color: '#fff' } : {}]}>Ajuda{"\n"}Rápida</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.card, settings.largeButtons ? { paddingVertical: 22 } : {}, settings.highContrast ? { backgroundColor: '#111' } : {}]} accessibilityRole="button" onPress={() => router.push('/settings')}>
            <Ionicons name="settings" size={34} color={iconColor} />
            <Text style={[styles.cardText, { fontSize: 14 * (settings.textSize === 'large' ? 1.1 : settings.textSize === 'small' ? 0.9 : 1) }, settings.highContrast ? { color: '#fff' } : {}]}>Configurações</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.chatbotRow}>
          <TouchableOpacity style={[styles.chatbotCard, settings.largeButtons ? { paddingVertical: 20 } : {}, settings.highContrast ? { backgroundColor: '#111' } : {}]} accessibilityRole="button" onPress={() => router.push('/chatbot')}>
            <MaterialCommunityIcons name="chat" size={36} color={iconColor} />
            <Text style={[styles.chatbotText, settings.highContrast ? { color: '#fff' } : {}, { fontSize: 16 * (settings.textSize === 'large' ? 1.15 : settings.textSize === 'small' ? 0.9 : 1) }]}>Assistente Digital</Text>
            <Text style={[styles.chatbotSub, settings.highContrast ? { color: '#ddd' } : {}, { fontSize: 13 * (settings.textSize === 'large' ? 1.1 : settings.textSize === 'small' ? 0.9 : 1) }]}>Pergunte como usar o celular, sites e muito mais</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={[styles.footer, settings.highContrast ? { backgroundColor: '#000', borderTopColor: '#222' } : {}]}>
        <TouchableOpacity style={styles.tab} accessibilityRole="button" onPress={() => router.push('/home')}>
          <MaterialCommunityIcons name="home" size={20} color={settings.highContrast ? '#fff' : undefined} />
          <Text style={[styles.tabText, { fontSize: 12 * (settings.textSize === 'large' ? 1.1 : settings.textSize === 'small' ? 0.9 : 1) }, settings.highContrast ? { color: '#fff' } : {}]}>Início</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab} accessibilityRole="button" onPress={() => router.push('/learn')}>
          <MaterialCommunityIcons name="book-open-variant" size={20} color={settings.highContrast ? '#fff' : undefined} />
          <Text style={[styles.tabText, { fontSize: 12 * (settings.textSize === 'large' ? 1.1 : settings.textSize === 'small' ? 0.9 : 1) }, settings.highContrast ? { color: '#fff' } : {}]}>Aulas</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab} accessibilityRole="button" onPress={() => router.push('/contacts')}>
          <MaterialCommunityIcons name="phone" size={20} color={settings.highContrast ? '#fff' : undefined} />
          <Text style={[styles.tabText, { fontSize: 12 * (settings.textSize === 'large' ? 1.1 : settings.textSize === 'small' ? 0.9 : 1) }, settings.highContrast ? { color: '#fff' } : {}]}>Contatos</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab} accessibilityRole="button" onPress={() => router.push('/settings')}>
          <MaterialCommunityIcons name="cog" size={20} color={settings.highContrast ? '#fff' : undefined} />
          <Text style={[styles.tabText, { fontSize: 12 * (settings.textSize === 'large' ? 1.1 : settings.textSize === 'small' ? 0.9 : 1) }, settings.highContrast ? { color: '#fff' } : {}]}>Config</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: { height: 64, backgroundColor: '#05b1cb', alignItems: 'center', justifyContent: 'center', borderBottomLeftRadius: 18, borderBottomRightRadius: 18 },
  headerTitle: { color: '#fff', fontWeight: '700', fontSize: 18 },
  container: { flex: 1, padding: 20 },
  greeting: { fontSize: 22, fontWeight: '700', textAlign: 'center', marginVertical: 16, color: '#13384a' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: '48%', backgroundColor: '#fff', padding: 18, borderRadius: 12, alignItems: 'center', marginBottom: 14, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  cardIcon: { fontSize: 32, marginBottom: 10 },
  cardText: { textAlign: 'center', fontSize: 14, color: '#22333b', fontWeight: '600' },
  footer: { height: 72, borderTopWidth: 1, borderColor: '#eee', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  tab: { alignItems: 'center' },
  tabIcon: { fontSize: 20 },
  tabText: { fontSize: 12, marginTop: 2 }
  ,
  chatbotRow: { width: '100%', marginTop: 8, alignItems: 'center' },
  chatbotCard: { width: '100%', backgroundColor: '#fff', padding: 18, borderRadius: 12, alignItems: 'center', marginBottom: 14, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  chatbotText: { marginTop: 8, fontSize: 16, fontWeight: '700', color: '#13384a' },
  chatbotSub: { fontSize: 13, color: '#6b6f76', textAlign: 'center', marginTop: 6 }
})
