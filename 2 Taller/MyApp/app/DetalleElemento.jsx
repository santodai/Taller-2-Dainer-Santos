import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Image, TextInput, FlatList } from 'react-native';
import { Text, Button, Card } from 'react-native-paper';


const elementosData = [
  {
    id: '1',
    titulo: 'Camiseta Deportiva',
    precio: '$29,99',
    descripcion: 'Camiseta transpirable ideal para actividades deportivas.',
    imagen: 'https://via.placeholder.com/150/3b82f6/ffffff?text=Camiseta'
  },
  {
    id: '2',
    titulo: 'Zapatos ',
    precio: '$49,99',
    descripcion: 'Zapatos ligeros y cómodos para correr largas distancias.',
    imagen: 'https://via.placeholder.com/150/f59e0b/ffffff?text=Zapatos'
  },
  {
    id: '3',
    titulo: 'Reloj ',
    precio: '$99,99',
    descripcion: 'Reloj con monitor de ritmo cardíaco y seguimiento de pasos.',
    imagen: 'https://via.placeholder.com/150/10b981/ffffff?text=Reloj'
  },
  {
    id: '4',
    titulo: 'Mochila Escolar',
    precio: '$39,99',
    descripcion: 'Mochila resistente al agua con varios compartimentos.',
    imagen: 'https://via.placeholder.com/150/ef4444/ffffff?text=Mochila'
  }
];

const DetalleElemento = () => {
  const [textoBuscar, setTextoBuscar] = useState('');
  const [elementosFiltrados, setElementosFiltrados] = useState(elementosData);

  useEffect(() => {
    
    const filtrados = elementosData.filter(item =>
      item.titulo.toLowerCase().includes(textoBuscar.toLowerCase())
    );
    setElementosFiltrados(filtrados);
  }, [textoBuscar]);

  return (
    <View style={styles.container}>
    
      <TextInput
        style={styles.input}
        placeholder="Buscar producto..."
        value={textoBuscar}
        onChangeText={setTextoBuscar}
      />

      
      <FlatList
        data={elementosFiltrados}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Card mode="elevated" style={styles.card}>
            <Card.Content style={styles.cardContent}>
              <Image source={{ uri: item.imagen }} style={styles.image} />
              <Text style={styles.title}>{item.titulo}</Text>
              <Text style={styles.price}>{item.precio}</Text>
              <Text style={styles.description}>{item.descripcion}</Text>
              <Button
                mode="contained"
                style={styles.button}
                onPress={() => console.log(`Acción en ${item.titulo}`)}
              >
                Comprar
              </Button>
            </Card.Content>
          </Card>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f1f5f9'
  },
  input: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ccc'
  },
  card: {
    borderRadius: 16,
    marginBottom: 15,
    paddingVertical: 16,
    paddingHorizontal: 12
  },
  cardContent: {
    alignItems: 'center'
  },
  image: {
    width: 130,
    height: 130,
    marginBottom: 20,
    borderRadius: 16
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
    color: '#1f2937'
  },
  price: {
    fontSize: 18,
    fontWeight: '600',
    color: '#3b82f6',
    marginBottom: 12
  },
  description: {
    fontSize: 14,
    color: '#4b5563',
    textAlign: 'center',
    marginBottom: 20
  },
  button: {
    width: '70%',
    borderRadius: 8,
    backgroundColor: '#3b82f6'
  }
});

export default DetalleElemento;
