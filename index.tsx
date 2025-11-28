import { View, Text, StyleSheet, Alert, TouchableOpacity } from "react-native"
import { useRouter } from 'expo-router'
import { useAccessibility } from '../context/AccessibilityContext'

export default function Index(){
    const router = useRouter()
    const { settings } = useAccessibility()
    function handleMensagem(){
        Alert.alert("Bem-vindo ao Cuida Digital!")
    }
    function handleOpenLogin(){
        router.push('/login')
    }
        const scale = settings.textSize === 'large' ? 1.2 : settings.textSize === 'small' ? 0.9 : 1
        const titleStyle = { fontSize: 32 * scale }
        const subStyle = { fontSize: 15 * scale }
        const buttonStyle = [styles.loginButton, settings.largeButtons ? { paddingVertical: 16, paddingHorizontal: 24 } : {} , settings.highContrast ? { borderColor: '#000' } : {}]
        const buttonTextStyle = [styles.loginButtonText, settings.highContrast ? { color: '#fff' } : { color: '#05b1cb' }]
        return (
                <View style={[styles.container, settings.highContrast ? { backgroundColor: '#000' } : {}]}>
                        <Text style={[styles.title, titleStyle, settings.highContrast ? { color: '#fff' } : {}]}>Cuida Digital</Text>
                        <Text style={[styles.subtitulo, subStyle, settings.highContrast ? { color: '#ddd' } : {}]}>Bem-vindo ao Cuida Digital!</Text>
                       
                        <TouchableOpacity
                            style={buttonStyle}
                            activeOpacity={0.8}
                            onPress={handleOpenLogin}
                            accessibilityRole="button"
                        >
                            <Text style={buttonTextStyle}>Login</Text>
                        </TouchableOpacity>
                </View>
        )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 32,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
    
    },
    title: {
        fontSize: 32,
        fontWeight: '700',
        color: '#05b1cbf4'
    },
    subtitulo: {
        fontSize: 15,
        fontWeight: '400',
        color: '#000000'
    },
    botao: {
        backgroundColor: '#05b1cb',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        marginTop: 20,
        elevation: 2
    },
    botaoTexto: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600'
    }
    ,
    loginButton: {
        marginTop: 12,
        paddingVertical: 10,
        paddingHorizontal: 18,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#05b1cb',
        backgroundColor: 'transparent',
        alignItems: 'center'
    },
    loginButtonText: {
        color: '#05b1cb',
        fontSize: 15,
        fontWeight: '600'
    }

})