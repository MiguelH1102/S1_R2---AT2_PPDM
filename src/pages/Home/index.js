import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, Pressable, KeyboardAvoidingView, ScrollView, Platform, Image} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function Home() {
    const navigation = useNavigation();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FontAwesome name='home' size={48} color='#f41d1d'> Home</FontAwesome>
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios'? 'padding': 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
  
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps='handled'>

      <Text style={styles.tiltle}>Sobre a enpresa:</Text>
      <Text style={styles.text}>A enpresa Maluco's Drinks criada em 2026 com o intuido de trazer os Drinks mais malucos que você vai ver na terra </Text>
    

    
     <Pressable style={styles.button} onPress={()=> navigation.navigate('Produtos')}>
        <Text style={{ color: 'white' }}>Acessar a página Produtos</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={()=> navigation.navigate('Contatos')}>
        <Text style={{ color: 'white' }}> Acessar a página de Contatos</Text>
      </Pressable>

      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  button:{
    alignItems:'center',
    justifyContent: 'center',
    backgroundColor: '#fc3b3b',
    marginTop:25,
    borderRadius:10,
    height:40,
    width: '60%',
  },
  alinharEmLinha:{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding:10
  },
  text:{
     marginLeft: 10,
    fontSize: 16,
  },
  tiltle:{
     fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
 
});