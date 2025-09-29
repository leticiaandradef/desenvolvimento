import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { AntDesign } from "@expo/vector-icons";

export default function App() {
  const [lista, setLista] = useState<string[]>([]);
  const [texto, setTexto] = useState<string>("");

  const adicionarItem = () => {
    if (texto.trim() === "") return;
    setLista([...lista, texto]);
    setTexto("");
  };

  const removerItem = (index: number) => {
    setLista((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Lista de Compras ⋆˚꩜｡</Text>

      <View style={styles.divpai}>
        <TextInput
          style={styles.input}
          placeholder="Digite aqui ˚ ༘♡ ⋆｡˚"
          placeholderTextColor="#b85cd4ff"
          value={texto}
          onChangeText={setTexto}
        />
        <TouchableOpacity style={styles.icon1} onPress={adicionarItem}>
          <AntDesign name="plus-circle" size={30} color="#b85cd4ff" />
        </TouchableOpacity>
      </View>

      <View style={styles.tabela}>
        <FlatList
          data={lista}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item, index }) => (
            <View style={styles.item}>
              <AntDesign name="check-circle" size={24} color="#b85cd4ff" />
              <Text style={styles.texttabela}>{item}</Text>
              <TouchableOpacity onPress={() => removerItem(index)}>
                <AntDesign name="close-circle" size={24} color="red" />
              </TouchableOpacity>
            </View>
          )}
        />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E3A7F5",
    paddingTop: 25,
  },
  divpai: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
  },
  input: {
    backgroundColor: "#fff",
    flex: 1,
    borderRadius: 15,
    paddingLeft: 8,
    marginLeft: 10,
  },
  icon1: {
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    marginLeft: 5,
  },
  item: {
    borderBottomWidth: 1,
    borderColor: "#000",
    flexDirection: "row",
    margin: 10,
    alignItems: "center",
    justifyContent: "space-between",
  },
  tabela: {
    borderWidth: 2,
    borderColor: "black",
    flex: 1,
    margin: 15,
    borderRadius: 25,
    padding: 10,
  },
  texttabela: {
    color: "#b85cd4ff",
    fontWeight: "bold",
    fontSize: 20,
    marginLeft: 10,
    flex: 1,
  },
  text: {
    color: "#b85cd4ff",
    fontWeight: "bold",
    fontSize: 25,
    marginBottom: 10,
    textAlign: "center",
  },
});