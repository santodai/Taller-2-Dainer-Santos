import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { List, TouchableRipple } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';


const items = [
  { title: "Autor", icon: "account", route: "Autor", color: "#e0e7ff" },
  { title: "Inicio de sesión", icon: "lock", route: "InicioSesion", color: "#fbb6ce" },
  { title: "Pantalla principal", icon: "home", route: "PantallaPrincipal", color: "#c3dafe" },
  { title: "Lista de elementos", icon: "format-list-bulleted", route: "ListaElementos", color: "#fed7aa" },
  { title: "Detalle de elemento", icon: "account-box", route: "DetalleElemento", color: "#fcd34d" },
  { title: "Formulario de registro", icon: "form-select", route: "Registro", color: "#d1fae5" },
  { title: "Configuración", icon: "cog", route: "Configuracion", color: "#e2e8f0" },
  { title: "Perfil de usuario", icon: "account-circle", route: "Usuario", color: "#ede9fe" },
  { title: "Lista de servicios", icon: "book-open-page-variant", route: "Servicios", color: "#e0f2fe" }
];

const MenuPrincipal = () => {
  const navigation = useNavigation();

 
  const renderItem = ({ item }) => (
    <TouchableRipple
      onPress={() => navigation.navigate(item.route)}
      rippleColor="rgba(0, 0, 0, .08)"
    >
      <List.Item
        title={item.title}
        titleStyle={styles.itemTitle}
        style={[styles.itemContainer, { backgroundColor: item.color }]}
        left={props => (
          <List.Icon {...props} icon={item.icon} color="#000" />
        )}
        right={props => (
          <List.Icon {...props} icon="chevron-right" color="#A5AEBC" />
        )}
      />
    </TouchableRipple>
  );

  return (
    <View style={styles.container}>
      <List.Section title="Pantallas">
        <FlatList
          data={items}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderItem}
        />
      </List.Section>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10
  },
  itemContainer: {
    borderRadius: 10,
    marginBottom: 8,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: 'bold'
  }
});

export default MenuPrincipal;
