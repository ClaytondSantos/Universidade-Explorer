import React from 'react';
import { View, Text, Button, FlatList, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  const cursos = [
    { id: '1', nome: 'Engenharia Informatica' },
    { id: '2', nome: 'Linguas e Relacoes Empresarias' },
    { id: '4', nome: 'Medicina' },
    { id: '5', nome: 'Enfermagem' },
    { id: '6', nome: 'Energias Renovaveis' },
    { id: '7', nome: 'Psicologia' },

  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Universidade Explorer</Text>
      <FlatList
        data={cursos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Button
            title={item.nome}
            color="#007BFF"
            onPress={() => navigation.navigate('Course', { curso: item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f1f1f3e0' },
  title: { fontSize: 24, fontWeight: 'black', marginBottom: 20, textAlign:'center' },
});
