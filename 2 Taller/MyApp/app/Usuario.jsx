import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  const [usuarios] = useState([
    { id: '1', nombre: 'David Moreno', email: 'davidmoreno@email.com' },
    { id: '2', nombre: ' Smith Mena', email: 'Smithmena@email.com' },
    { id: '3', nombre: 'Carlos casa', email: 'carloscasa@email.com' },
    { id: '4', nombre: 'Ana Torres', email: 'anatorres@email.com' },
  ]);
  const [busqueda, setBusqueda] = useState('');
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);

  const usuariosFiltrados = usuarios.filter(u =>
    u.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    u.email.toLowerCase().includes(busqueda.toLowerCase())
  );

  if (usuarioSeleccionado) {
    return (
      <View style={styles.container}>
        {/* Flecha de atrás */}
        <TouchableOpacity style={styles.backButton} onPress={() => setUsuarioSeleccionado(null)}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>

        {/* Avatar */}
        <Image
          source={{ uri: 'https://via.placeholder.com/100' }}
          style={styles.avatar}
        />

        {/* Nombre y correo */}
        <Text style={styles.nombre}>{usuarioSeleccionado.nombre}</Text>
        <Text style={styles.email}>{usuarioSeleccionado.email}</Text>

        {/* Botones */}
        <TouchableOpacity style={styles.boton}>
          <Ionicons name="create-outline" size={20} color="black" style={styles.icono} />
          <Text style={styles.textoBoton}>Editar perfil</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.boton}>
          <Ionicons name="notifications-outline" size={20} color="black" style={styles.icono} />
          <Text style={styles.textoBoton}>Notificaciones</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.boton}>
          <Ionicons name="settings-outline" size={20} color="black" style={styles.icono} />
          <Text style={styles.textoBoton}>Configuración</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.boton}>
          <Ionicons name="help-circle-outline" size={20} color="black" style={styles.icono} />
          <Text style={styles.textoBoton}>Ayuda</Text>
        </TouchableOpacity>

        {/* Botón Cerrar sesión */}
        <TouchableOpacity>
          <Text style={styles.cerrarSesion}>Cerrar sesión</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Usuarios</Text>
      <TextInput
        style={styles.input}
        placeholder="Buscar usuario..."
        value={busqueda}
        onChangeText={setBusqueda}
      />
      <FlatList
        data={usuariosFiltrados}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.usuario} onPress={() => setUsuarioSeleccionado(item)}>
            <Text style={styles.usuarioNombre}>{item.nombre}</Text>
            <Text style={styles.usuarioEmail}>{item.email}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 8,
    borderRadius: 8,
    marginBottom: 10,
  },
  usuario: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  usuarioNombre: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  usuarioEmail: {
    fontSize: 14,
    color: '#666',
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 1,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignSelf: 'center',
    marginTop: 60,
    backgroundColor: '#ddd',
  },
  nombre: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },
  email: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  boton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  icono: {
    marginRight: 10,
  },
  textoBoton: {
    fontSize: 16,
  },
  cerrarSesion: {
    color: '#007AFF',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
});
