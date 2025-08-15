import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, List, Avatar, Chip } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

const ListaServicios = () => {
  const navigation = useNavigation();

  const servicios = [
    {
      title: 'Servicio de Notificación Telefónica',
      description: 'Abrir servicios telefónicos para alertas de dispositivos para mejorar la notificación en tiempo real de tu hogar',
      icon: 'phone',
      route: 'NotificacionTelefonica',
      color: '#4ade80'
    },
    {
      title: 'Protección inteligente',
      description: 'Aplicación de alarma para el hogar, protegiendo la seguridad de tu hogar',
      icon: 'shield-home',
      route: 'ProteccionInteligente',
      color: '#60a5fa'
    },
    {
      title: 'Compras',
      description: 'Encuentra rápidamente productos y marcas, descubre mis productos inteligentes',
      icon: 'cart',
      route: 'Compras',
      color: '#fbbf24'
    },
    {
      title: 'Maestro de Iluminación',
      description: 'Proporciona soluciones de iluminación personalizadas basadas en IA',
      icon: 'lightbulb-on',
      route: 'MaestroIluminacion',
      color: '#a78bfa',
      nuevo: true
    },
    {
      title: 'Asistente de voz de terceros',
      description: 'Utiliza altavoces inteligentes',
      icon: 'microphone',
      route: 'AsistenteVoz',
      color: '#38bdf8'
    }
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Lista de servicios</Text>

      {servicios.map((item, index) => (
        <List.Item
          key={index}
          title={() => (
            <View style={styles.titleContainer}>
              <Text style={styles.titleText}>{item.title}</Text>
              {item.nuevo && (
                <Chip style={styles.nuevoChip} textStyle={{ color: '#fff', fontSize: 10 }}>
                  Nuevo
                </Chip>
              )}
            </View>
          )}
          description={item.description}
          descriptionNumberOfLines={2}
          left={() => (
            <Avatar.Icon 
              icon={item.icon} 
              size={40} 
              style={{ backgroundColor: item.color, marginRight: 8 }}
            />
          )}
          right={() => <List.Icon icon="chevron-right" />}
          onPress={() => navigation.navigate(item.route)}
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  titleText: {
    fontSize: 16,
    fontWeight: 'bold',
    flexShrink: 1
  },
  nuevoChip: {
    backgroundColor: '#f97316',
    height: 20,
    marginLeft: 6
  }
});

export default ListaServicios;
