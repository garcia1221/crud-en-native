import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet
} from 'react-native';

export default function App() {
  const [texto, setTexto] = useState("");
  const [lista, setLista] = useState([]);
  const [editando, setEditando] = useState(false);
  const [idEditar, setIdEditar] = useState(null);

  // CREATE & UPDATE
  const guardar = () => {
    if (texto.trim() === "") return;

    if (editando) {
      setLista(lista.map(item =>
        item.id === idEditar ? { ...item, texto } : item
      ));
      setEditando(false);
      setIdEditar(null);
    } else {
      setLista([...lista, { id: Date.now().toString(), texto }]);
    }

    setTexto("");
  };

  // DELETE
  const eliminar = (id) => {
    setLista(lista.filter(item => item.id !== id));
  };

  // EDIT
  const editar = (item) => {
    setTexto(item.texto);
    setEditando(true);
    setIdEditar(item.id);
  };

  return (
    <View style={styles.container}>
  <Text>CRUD</Text>

  <TextInput
    placeholder="Escribe..."
    value={texto}
    onChangeText={setTexto}
  />

  <TouchableOpacity onPress={guardar}>
    <Text>{editando ? "Actualizar" : "Agregar"}</Text>
  </TouchableOpacity>

  <FlatList
    data={lista}
    keyExtractor={i => i.id}
    renderItem={({ item }) => (
      <View>
        <Text>{item.texto}</Text>

        <TouchableOpacity onPress={() => editar(item)}>
          <Text>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => eliminar(item.id)}>
          <Text>Eliminar</Text>
        </TouchableOpacity>
      </View>
    )}
  />
</View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold'
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginVertical: 10
  },
  boton: {
    backgroundColor: 'black',
    padding: 10,
    alignItems: 'center'
  },
  botonTexto: {
    color: 'white'
  },
  item: {
    padding: 10,
    borderBottomWidth: 1,
    marginTop: 10
  },
  botones: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  }
});