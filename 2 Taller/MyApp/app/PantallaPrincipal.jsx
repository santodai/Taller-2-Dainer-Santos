
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';


const conocimientosData = [
  {
    id: 1,
    nombre: 'Concepto 1',
    descripcion: 'Este es el detalle del concepto 1. Información más larga que puede ser mostrada o no.',
    imagen: 'https://cdn-icons-png.flaticon.com/512/2906/2906274.png'
  },
  {
    id: 2,
    nombre: 'Concepto 2',
    descripcion: 'Descripción breve del concepto 2 con detalles adicionales si el usuario quiere ver más.',
    imagen: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
  },
  {
    id: 3,
    nombre: 'Concepto 3',
    descripcion: 'Información detallada sobre el concepto 3. Se puede expandir o contraer.',
    imagen: 'https://cdn-icons-png.flaticon.com/512/1077/1077012.png'
  }
];

export default function App() {
  const [pantalla, setPantalla] = useState('inicio'); 
  const [expandido, setExpandido] = useState({}); 

  
  const PantallaPrincipal = () => (
    <View style={styles.container}>
      <Text style={styles.titulo}>¡Bienvenido!</Text>
      <Text style={styles.subtitulo}>¡Nos alegra tenerte aquí!</Text>

      <Image
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/4333/4333609.png' }}
        style={styles.imagen}
      />

      <TouchableOpacity style={styles.boton} onPress={() => setPantalla('conocimientos')}>
        <Text style={styles.botonTexto}>Empezar</Text>
      </TouchableOpacity>
    </View>
  );


  const ConocimientosPrevios = () => (
    <View style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {conocimientosData.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image source={{ uri: item.imagen }} style={styles.cardImagen} />
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitulo}>{item.nombre}</Text>
              <Text numberOfLines={expandido[item.id] ? undefined : 2} style={styles.cardDescripcion}>
                {item.descripcion}
              </Text>
              <TouchableOpacity
                onPress={() => setExpandido((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
              >
                <Text style={styles.verMas}>
                  {expandido[item.id] ? 'Ver menos' : 'Ver más'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

  
      <View style={styles.menuInferior}>
        <TouchableOpacity onPress={() => setPantalla('inicio')}>
          <MaterialIcons name="home" size={28} color="#2563eb" />
        </TouchableOpacity>
        <TouchableOpacity>
          <MaterialCommunityIcons name="book-open-page-variant" size={28} color="#2563eb" />
        </TouchableOpacity>
        <TouchableOpacity>
          <MaterialIcons name="settings" size={28} color="#2563eb" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return pantalla === 'inicio' ? <PantallaPrincipal /> : <ConocimientosPrevios />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 10
  },
  subtitulo: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 30
  },
  imagen: {
    width: 220,
    height: 220,
    marginBottom: 40
  },
  boton: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 10
  },
  botonTexto: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold'
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 2
  },
  cardImagen: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 12
  },
  cardTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937'
  },
  cardDescripcion: {
    fontSize: 14,
    color: '#4b5563',
    marginTop: 4
  },
  verMas: {
    color: '#2563eb',
    marginTop: 4,
    fontWeight: '600'
  },
  menuInferior: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    backgroundColor: '#e5e7eb',
    borderTopWidth: 1,
    borderTopColor: '#d1d5db'
  }
});
