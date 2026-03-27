
import { StyleSheet, Text, ScrollView, View, Pressable, Button, Alert} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function Produtos() {
  return (
    <ScrollView>
    <SafeAreaView style={{ flex: 1 }}>

        <View style={styles.card}>
          <Text style={styles.nome}>Coca Cola</Text>
          <Text style={styles.preco}>R$ 20,00</Text>
          <Text style={styles.pix}>PIX: R$ 15,00</Text>
          <Text style={styles.qtd}>Quantidade: 1</Text>
          <Pressable>
           <Button title='Adicionar ao carrinho' color= 'red' onPress={()=> Alert.alert('Menssagem', 'Produto adicionado ao carrinho',[
        {  text:'Ok',},{text: 'Cancelar',}
      ])}/>
          </Pressable>
        </View>

      

        <View style={styles.card}>
          <Text style={styles.nome}>Guárana</Text>
          <Text style={styles.preco}>R$ 15,00</Text>
          <Text style={styles.pix}>PIX: R$ 10,00</Text>
          <Text style={styles.qtd}>Quantidade: 1</Text>
          <Pressable>
             <Button title='Adicionar ao carrinho' color= 'red' onPress={()=> Alert.alert('Menssagem', 'Produto adicionado ao carrinho',[
        {  text:'Ok',},{text: 'Cancelar',}
      ])}/>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.nome}>Fanta</Text>
          <Text style={styles.preco}>R$ 13,00</Text>
          <Text style={styles.pix}>PIX: R$ 20,00</Text>
          <Text style={styles.qtd}>Quantidade: 1</Text>
          <Pressable>
             <Button title='Adicionar ao carrinho' color= 'red' onPress={()=> Alert.alert('Menssagem', 'Produto adicionado ao carrinho',[
        {  text:'Ok',},{text: 'Cancelar',}
      ])}/>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.nome}>Moster</Text>
          <Text style={styles.preco}>R$ 20,00</Text>
          <Text style={styles.pix}>PIX: R$ 20,00</Text>
          <Text style={styles.qtd}>Quantidade: 1</Text>
          <Pressable>
             <Button title='Adicionar ao carrinho' color= 'red' onPress={()=> Alert.alert('Menssagem', 'Produto adicionado ao carrinho',[
        {  text:'Ok',},{text: 'Cancelar',}
      ])}/>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.nome}>Pepis</Text>
          <Text style={styles.preco}>R$ 20,00</Text>
          <Text style={styles.pix}>PIX: R$ 15,00</Text>
          <Text style={styles.qtd}>Quantidade: 1</Text>
          <Pressable>
             <Button title='Adicionar ao carrinho' color= 'red' onPress={()=> Alert.alert('Menssagem', 'Produto adicionado ao carrinho',[
        {  text:'Ok',},{text: 'Cancelar',}
      ])}/>
          </Pressable>
        </View>

    </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: '#F4F6F7',
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    alignItems: 'center',
    elevation: 3,
  },


  nome: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  preco: {
    color: '#555',
  },

  pix: {
    color: '#27AE60',
    fontWeight: 'bold',
    marginBottom: 5,
  },

  qtd: {
    marginBottom: 10,
  },

  botao: {
    backgroundColor: '#2E86DE',
    color: '#FFF',
    padding: 8,
    borderRadius: 5,
  },

});