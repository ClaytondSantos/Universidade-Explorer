import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function CourseScreen({ route, navigation }) {
  const { curso } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{curso.nome}</Text>
      <Text style={styles.desc}>Descrição: Curso de {curso.nome} com duração de 4 anos.</Text>
      <Button
        title="Ver Estudantes"
        color="#007BFF"
        onPress={() => navigation.navigate('Students', { cursoNome: curso.nome })}
      />
      <Button color="#007BFF" title="Voltar" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f1f1f3e0' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  desc: { fontSize: 16, marginBottom: 15 },
});
