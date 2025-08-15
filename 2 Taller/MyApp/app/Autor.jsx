
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const Autor = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Información del Autor</Text>

      <Image
        source={require('./img/dai.jpg')} 
        style={styles.image}
      />

      <Text style={styles.name}>DAINER MOSQUERA SANTOS </Text>
      <View style={styles.line} />

      <View style={styles.infoBox}>
        <Text style={styles.label}>Programa:</Text>
        <Text style={styles.value}>Ingeniería Teleinformática</Text>

        <Text style={styles.label}>Universidad:</Text>
        <Text style={styles.value}>Tecnológica del Chocó Diego Luis Córdoba</Text>

        <Text style={styles.label}>Correo:</Text>
        <Text style={styles.value}>deiner@santos.com</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 50,
    paddingHorizontal: 20,
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    flex: 1

  },

  image: { width: 200, height: 200, marginBottom: 30, },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1f2937'
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#d1d5db'
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 10
  },
  line: {
    width: '60%',
    height: 1,
    backgroundColor: '#d1d5db',
    marginVertical: 10
  },
  infoBox: {
    alignItems: 'center'
  },
  label: {
    fontWeight: '600',
    fontSize: 16,
    color: '#6b7280',
    marginTop: 10
  },
  value: {
    fontSize: 16,
    color: '#374151'
  }
});

export default Autor;
