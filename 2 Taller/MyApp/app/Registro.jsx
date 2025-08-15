import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, TextInput, Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';


const usuariosJSON = [
  { nombre: 'Dainer  Santos', correo: 'dainer@santos.com', contrasena: '123456' },
  { nombre: 'Alexander Mosquera', correo: 'alexander@mosquera.com', contrasena: '12345' }
];

export default function Registro() {
  const navigation = useNavigation();
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [confirmarContrasena, setConfirmarContrasena] = useState('');

  const handleRegistro = () => {
    
    if (!nombre || !correo || !contrasena || !confirmarContrasena) {
      Alert.alert('Error', 'Todos los campos son obligatorios.');
      return;
    }

    
    if (contrasena !== confirmarContrasena) {
      Alert.alert('Error', 'Las contraseñas no coinciden.');
      return;
    }

    
    const usuarioExistente = usuariosJSON.find(
      (usuario) => usuario.correo.toLowerCase() === correo.toLowerCase()
    );

    if (usuarioExistente) {
      Alert.alert('Advertencia', 'El usuario ya existe.');
    } else {
      
      usuariosJSON.push({ nombre, correo, contrasena });
      Alert.alert('Éxito', 'Usuario registrado correctamente.');
     
      setNombre('');
      setCorreo('');
      setContrasena('');
      setConfirmarContrasena('');
      
      
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Registro</Text>

      <Text style={styles.label}>Nombre</Text>
      <TextInput
        mode="outlined"
        value={nombre}
        onChangeText={setNombre}
        style={styles.input}
      />

      <Text style={styles.label}>Correo electrónico</Text>
      <TextInput
        mode="outlined"
        value={correo}
        onChangeText={setCorreo}
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />

      <Text style={styles.label}>Contraseña</Text>
      <TextInput
        mode="outlined"
        value={contrasena}
        onChangeText={setContrasena}
        secureTextEntry
        style={styles.input}
      />

      <Text style={styles.label}>Confirmar contraseña</Text>
      <TextInput
        mode="outlined"
        value={confirmarContrasena}
        onChangeText={setConfirmarContrasena}
        secureTextEntry
        style={styles.input}
      />

      <Button mode="contained" onPress={handleRegistro} style={styles.button}>
        Registrarse
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f6f8fc',
    flexGrow: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
  },
  label: {
    fontSize: 16,
    marginBottom: 4,
    fontWeight: '600',
    color: '#333',
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginTop: 20,
    paddingVertical: 6,
    borderRadius: 6,
  },
});
