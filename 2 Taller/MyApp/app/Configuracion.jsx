import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Text, List, Switch, Divider } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

export default function Configuracion() {
  const navigation = useNavigation();
  const [notificaciones, setNotificaciones] = useState(true);

  const handleCerrarSesion = () => {
    Alert.alert('Cerrar sesión', '¿Estás seguro que quieres salir?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sí, salir', onPress: () => console.log('Sesión cerrada') }
    ]);
  };

  const handleCuenta = () => {
    Alert.alert('Cuenta', 'Aquí podrías editar tu información de cuenta.');
  };

  const handlePrivacidad = () => {
    Alert.alert('Privacidad', 'Aquí podrías configurar opciones de privacidad.');
  };

  const handleSeguridad = () => {
    Alert.alert('Seguridad', 'Aquí podrías cambiar tu contraseña o activar 2FA.');
  };

  const handleAyuda = () => {
    Alert.alert('Ayuda', 'Información y soporte.');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Ajustes</Text>

      <List.Item
        title="Cuenta"
        right={() => <List.Icon icon="account" />}
        onPress={handleCuenta}
        style={styles.item}
      />
      <Divider />

      <List.Item
        title="Notificaciones"
        right={() => (
          <Switch
            value={notificaciones}
            onValueChange={() => setNotificaciones(!notificaciones)}
          />
        )}
        style={styles.item}
      />
      <Divider />

      <List.Item
        title="Privacidad"
        right={() => <List.Icon icon="shield-lock-outline" />}
        onPress={handlePrivacidad}
        style={styles.item}
      />
      <Divider />

      <List.Item
        title="Seguridad"
        right={() => <List.Icon icon="lock-outline" />}
        onPress={handleSeguridad}
        style={styles.item}
      />
      <Divider />

      <List.Item
        title="Ayuda"
        right={() => <List.Icon icon="help-circle-outline" />}
        onPress={handleAyuda}
        style={styles.item}
      />
      <Divider />

      <TouchableOpacity onPress={handleCerrarSesion}>
        <Text style={styles.logout}>Cerrar sesión</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    flexGrow: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  item: {
    paddingVertical: 10,
  },
  logout: {
    textAlign: 'center',
    color: '#007bff',
    marginTop: 30,
    fontSize: 16,
    fontWeight: '500',
  },
});
