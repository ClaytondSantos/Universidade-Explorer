import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ProfileScreen({ route, navigation }) {
  const { estudante } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil do Estudante</Text>
      <Text style={styles.name}>Nome: {estudante.nome}</Text>
      <Button color="#007BFF" title="Voltar" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f1f1f3e0' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 15 },
  name: { fontSize: 18, marginBottom: 20 },
});
