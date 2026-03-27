import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, FontAwesome } from '@expo/vector-icons';

export default function Contatos() {
  return (
    <SafeAreaView style={styles.container}>
      
      <Text style={styles.title}>Contato das Maluco Drinks</Text>

      <View style={styles.card}>
        
        <View style={styles.item}>
          <FontAwesome name="phone" size={22} color="#2E86DE" />
          <Text style={styles.text}>Telefone: (19) 5534-1542</Text>
        </View>

        <View style={styles.item}>
          <FontAwesome name="whatsapp" size={22} color="#25D366" />
          <Text style={styles.text}>WhatsApp: (11) 91234-5678</Text>
        </View>

        <View style={styles.item}>
          <Ionicons name="location" size={22} color="red" />
          <Text style={styles.text}>
            Endereço: Rua Maluca, bairro Maluco, Cidade MalucaCity 
          </Text>
        </View>

        <View style={styles.item}>
          <Ionicons name="business" size={22} color="#f4f821" />
          <Text style={styles.text}>CNPJ: 14.645.472/3899-75</Text>
        </View>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f4f4',
    padding: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#2C3E50'
  },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 15,
    elevation: 3,
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },

  text: {
    marginLeft: 10,
    fontSize: 16,
    color: '#34495E'
  },
});