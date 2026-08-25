import { Link, useRouter } from 'expo-router'
import { Text, View } from 'react-native'
import Botao from '../../components/Botao'
import styles from '../../constants/styles'

// função principal da tela
export default function Index() {
const router = useRouter()
    return (
      // buscar o estilo centralizado do arquivo styles.ts
        <View style={[styles.centralizado, { gap: 10 }]}>
            <Text>Tela Inicial</Text>
            
            <Botao onPress={() => {
                router.push('/nova')
            }}>
                <Link href="/nova" style={{ color: '#fff' }}>
                    Ir para Tela Nova
                </Link>
            </Botao>
            </View>
    )
}
