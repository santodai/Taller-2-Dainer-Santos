import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { Card, Text, Button, Avatar, TextInput } from 'react-native-paper';
import { useRouter } from 'expo-router';

const datos = [
  {
    id: 1,
    titulo: 'Tarea 1',
    descripcion: 'Descripción de la tarea 1',
    icono: 'folder'
  },
  {
    id: 2,
    titulo: 'Tarea 2',
    descripcion: 'Descripción de la tarea 2',
    icono: 'calendar'
  },
  {
    id: 3,
    titulo: 'Tarea 3',
    descripcion: 'Descripción de la tarea 3',
    icono: 'account'
  }
];

const ListaElementos = () => {
  const [textoBuscar, setTextoBuscar] = useState('');
  const [listaFiltrada, setListaFiltrada] = useState(datos);
  const router = useRouter();

  useEffect(() => {
    const filtrados = datos.filter((item) =>
      item.titulo.toLowerCase().includes(textoBuscar.toLowerCase())
    );
    setListaFiltrada(filtrados);
  }, [textoBuscar]);

  const manejarAccion = (id) => {
    router.push(`/detalle/${id}`);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Lista</Text>

      <Card style={styles.buscador}>
        <Card.Content>
          <TextInput
            placeholder="Buscar"
            value={textoBuscar}
            onChangeText={setTextoBuscar}
            left={<TextInput.Icon icon="magnify" />}
            style={{ backgroundColor: 'transparent' }}
          />
        </Card.Content>
      </Card>

      {listaFiltrada.map((item) => (
        <Card key={item.id} style={styles.card}>
          <Card.Title
            title={item.titulo}
            subtitle={item.descripcion}
            left={(props) => <Avatar.Icon {...props} icon={item.icono} />}
            right={(props) => (
              <Button
                mode="contained"
                onPress={() => manejarAccion(item.id)}
                style={styles.boton}
              >
                Acción
              </Button>
            )}
          />
        </Card>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 10 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  buscador: { marginBottom: 15, backgroundColor: '#f1f5f9' },
  card: { marginBottom: 10, backgroundColor: '#e2e8f0', borderRadius: 10 },
  boton: { marginRight: 10, marginTop: 10 }
});

export default ListaElementos;
