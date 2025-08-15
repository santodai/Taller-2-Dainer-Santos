import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';

// Datos de usuarios integrados directamente
const usuarios = [
  {
    nombre: 'Juan Pérez',
    email: 'juan@example.com',
    password: '123456'
  },
  {
    nombre: 'Ana Gómez',
    email: 'ana@example.com',
    password: 'abcdef'
  }
];

export default function InicioSesion() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    const usuarioEncontrado = usuarios.find(
      (u) => u.email === email && u.password === password
    );

    if (usuarioEncontrado) {
      Alert.alert('Éxito', `Bienvenido ${usuarioEncontrado.nombre}`);
    } else {
      Alert.alert('Error', 'Correo o contraseña incorrectos');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>INICIAR SESIÓN</Text>

      <View style={styles.inputContainer}>
        <MaterialIcons name="email" size={22} color="#0c3c9cff" style={styles.icon} />
        <TextInput
          placeholder="Correo electrónico"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          keyboardType="email-address"
        />
      </View>

      <View style={styles.inputContainer}>
        <MaterialIcons name="lock" size={22} color="#043db0ff" style={styles.icon} />
        <TextInput
          placeholder="Contraseña"
          value={password}
          onChangeText={setPassword}
          style={styles.input}
          secureTextEntry
        />
      </View>

      <TouchableOpacity>
        <Text style={styles.forgot}>¿Olvidaste tu contraseña?</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginButtonText}>INICIAR SESIÓN</Text>
      </TouchableOpacity>

      <View style={styles.separator}>
        <View style={styles.line} />
        <Text style={styles.or}>o</Text>
        <View style={styles.line} />
      </View>

      {/* Botón Google */}
      <TouchableOpacity style={styles.altLogin}>
        <MaterialCommunityIcons name="google" size={22} color="#EA4335" style={styles.altIcon} />
        <Text style={styles.altText}>Iniciar sesión con Google</Text>
      </TouchableOpacity>

      {/* Botón Apple */}
      <TouchableOpacity style={styles.altLogin}>
        <MaterialCommunityIcons name="apple" size={22} color="#000" style={styles.altIcon} />
        <Text style={styles.altText}>Iniciar sesión con Apple</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    flex: 1,
    backgroundColor: '#f9fafb',
    justifyContent: 'center'
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 30
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e5e7eb',
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 15
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827'
  },
  icon: {
    marginRight: 10
  },
  forgot: {
    textAlign: 'right',
    color: '#2563eb',
    marginBottom: 20,
    fontSize: 14
  },
  loginButton: {
    backgroundColor: '#3225ebff',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 25
  },
  loginButtonText: {
    color: '#080808ff',
    fontSize: 16,
    fontWeight: 'bold'
  },
  separator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#d1d5db'
  },
  or: {
    marginHorizontal: 10,
    color: '#6b7280'
  },
  altLogin: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#d1d5db',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginBottom: 12
  },
  altIcon: {
    marginRight: 12
  },
  altText: {
    fontSize: 15,
    color: '#121111ff'
  }
});
