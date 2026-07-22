import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Tela Home
      </Text>

      <Button
        title="Ir para Perfil"
        onPress={() =>
          navigation.navigate("Perfil", {
            nome: "Maria",
            idade: 20
          })
        }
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
  }
});