import React from 'react';
import { View, Text, Button, FlatList, StyleSheet } from 'react-native';

export default function StudentsScreen({ route, navigation }) {
  const { cursoNome } = route.params;

  const estudantes = [
    { id: '1', nome: 'Elson' },
    { id: '2', nome: 'Joana' },
    { id: '3', nome: 'Rafael' },
    {id: '4', nome:'Clayton'},
    {id: '5', nome:'yuri'},
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Estudantes de {cursoNome}</Text>
      <FlatList
        data={estudantes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Button
            title={item.nome}
            color="#007BFF"
            onPress={() => navigation.navigate('Profile', { estudante: item })}
          />
        )}
      />
      <Button color="#007BFF" title="Voltar" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f1f1f3e0' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
});
