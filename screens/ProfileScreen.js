import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function ProfileScreen({ route, navigation }) {

  const { nome, idade } = route.params;

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Tela Perfil
      </Text>

      <Text style={styles.texto}>
        Nome: {nome}
      </Text>

      <Text style={styles.texto}>
        Idade: {idade}
      </Text>

      <Button
        title="Voltar"
        onPress={() => navigation.goBack()}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },

  titulo: {
    fontSize: 28,
    marginBottom: 20
  },

  texto: {
    fontSize: 20,
    marginBottom: 10
  }
});