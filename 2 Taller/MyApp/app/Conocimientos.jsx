
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import { MaterialIcons, Feather, Ionicons } from '@expo/vector-icons';

export default function Conocimientos() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Home</Text>

      
      <View style={styles.tabs}>
        <TouchableOpacity style={styles.tabActive}>
          <Text style={styles.tabTextActive}>Inicio</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Text style={styles.tabText}>Buscar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/4333/4333602.png' }}
          style={styles.image}
        />

        {[1, 2].map((item) => (
          <View key={item} style={styles.card}>
            <Text style={styles.cardTitle}>Card title</Text>
            <Text style={styles.cardText}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </Text>
            <TouchableOpacity>
              <Text style={styles.link}>Ver más</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      {/* Barra inferior */}
      <View style={styles.bottomBar}>
        <MaterialIcons name="home" size={26} color="#2563eb" />
        <Feather name="search" size={26} color="#6b7280" />
        <Ionicons name="person-outline" size={26} color="#6b7280" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 50
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: 20
  },
  tab: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
    backgroundColor: '#e5e7eb',
    marginRight: 10
  },
  tabActive: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
    backgroundColor: '#2563eb',
    marginRight: 10
  },
  tabText: {
    color: '#374151'
  },
  tabTextActive: {
    color: '#fff',
    fontWeight: 'bold'
  },
  image: {
    width: '100%',
    height: 180,
    resizeMode: 'contain',
    marginBottom: 20
  },
  card: {
    backgroundColor: '#f3f4f6',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6
  },
  cardText: {
    fontSize: 14,
    color: '#4b5563'
  },
  link: {
    marginTop: 8,
    color: '#2563eb',
    fontWeight: 'bold'
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb'
  }
});
