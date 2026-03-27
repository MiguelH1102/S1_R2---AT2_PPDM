import { NavigationContainer } from "@react-navigation/native";
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import Home from "./src/pages/Home";
import Produtos from "./src/pages/Produtos";
import Contatos from "./src/pages/Contatos";

const Steck = createNativeStackNavigator();

export default function App() {
  return (
   <NavigationContainer>
    <Steck.Navigator>

      <Steck.Screen
      name='Home'
      component={Home}
      options={{
        title:'Página inicial'
      }}
      />

       <Steck.Screen
      name='Produtos'
      component={Produtos}
      />

      <Steck.Screen
      name='Contatos'
      component={Contatos}
      />

    </Steck.Navigator>
   </NavigationContainer>
  );
}

