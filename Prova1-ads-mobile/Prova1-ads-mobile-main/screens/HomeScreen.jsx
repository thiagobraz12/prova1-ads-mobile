import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Button,
  TextInput,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';

const initialItems = [
  { id: '1', title: 'Item 1' },
  { id: '2', title: 'Item 2' },
];

export default function HomeScreen({ navigation }) {
  const [items, setItems] = useState(initialItems);
  const [newItem, setNewItem] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // ✅ estado de carregamento

  // Simula carregamento inicial (exemplo de tela “Carregando...”)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200); // 1,2 segundos só pra simular delay
    return () => clearTimeout(timer);
  }, []);

  // Criar ou atualizar item
  const handleAddOrUpdateItem = () => {
    const nome = newItem.trim();
    if (nome === '') return;

    setIsLoading(true); // mostra carregamento enquanto processa

    setTimeout(() => {
      if (editingItem) {
        // Atualiza item existente
        const atualizados = items.map((i) =>
          i.id === editingItem ? { ...i, title: nome } : i
        );
        setItems(atualizados);
        setEditingItem(null);
      } else {
        // Cria novo item
        const novo = { id: String(Date.now()), title: nome };
        setItems((prev) => [...prev, novo]);
      }
      setNewItem('');
      setIsLoading(false);
    }, 500); // simula tempo de operação
  };

  // Excluir item
  const handleDelete = (id) => {
    setIsLoading(true);
    setTimeout(() => {
      setItems((prev) => prev.filter((i) => i.id !== id));
      if (editingItem === id) {
        setEditingItem(null);
        setNewItem('');
      }
      setIsLoading(false);
    }, 300);
  };

  // Editar item
  const handleEdit = (id) => {
    const item = items.find((i) => i.id === id);
    if (item) {
      setNewItem(item.title);
      setEditingItem(id);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text style={styles.loadingText}>Carregando...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={true}
      >
        <View style={styles.container}>
          <Text style={styles.title}>Home - Lista de Itens</Text>

          {/* Lista de Itens */}
          {items.length > 0 ? (
            items.map((item) => (
              <View key={item.id} style={styles.item}>
                <Text style={styles.itemText}>{item.title}</Text>
                <View style={styles.buttonsRow}>
                  <Button
                    title="Editar"
                    color="#007bff"
                    onPress={() => handleEdit(item.id)}
                  />
                  <View style={{ width: 8 }} />
                  <Button
                    title="Excluir"
                    color="#dc3545"
                    onPress={() => handleDelete(item.id)}
                  />
                </View>
              </View>
            ))
          ) : (
            <Text style={styles.empty}>Nenhum item cadastrado.</Text>
          )}

          {/* Campo de texto */}
          <TextInput
            placeholder="Digite o nome do item..."
            value={newItem}
            onChangeText={setNewItem}
            style={styles.input}
          />

          {/* Botão Criar/Atualizar Item */}
          <View style={styles.buttonContainer}>
            <Button
              title={editingItem ? 'Atualizar Item' : 'Criar Item'}
              onPress={handleAddOrUpdateItem}
              color={editingItem ? '#28a745' : undefined}
            />
          </View>

          {/* Botão Sair */}
          <View style={styles.buttonContainer}>
            <Button
              title="Sair"
              color="red"
              onPress={() => navigation.replace('Login')}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
    paddingBottom: 60,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
  },
  itemText: {
    fontSize: 16,
    flex: 1,
  },
  buttonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
    marginBottom: 10,
  },
  buttonContainer: {
    width: '100%',
    marginBottom: 10,
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    marginVertical: 10,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#555',
  },
});
