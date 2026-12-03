
import React, { useState } from 'react';
import {
  View, Text, TextInput, Pressable,
  FlatList, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

import { RootState } from '../store/store';
import { toggleItem, deleteItem } from '../features/shopping/shoppingSlice';
import { Colors } from '../theme/colors';

export default function ShoppingListScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.shopping.items);
  const [search, setSearch] = useState('');

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const confirmDelete = (id: string) => {
    Alert.alert('Delete item?', 'Are you sure you want to remove this item?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => dispatch(deleteItem(id)),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Pressable onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back</Text>
      </Pressable>

      <Text style={styles.title}>My shopping list</Text>
      <Text style={styles.subtitle}>{items.length} items in your list</Text>

      <TextInput
        style={styles.search}
        placeholder="Search items..."
        value={search}
        onChangeText={setSearch}
      />

      <Pressable
        style={styles.addButton}
        onPress={() => navigation.navigate('AddItem')}
      >
        <Text style={styles.addText}>+ Add item</Text>
      </Pressable>

      <FlatList
        data={filteredItems}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <Text style={styles.empty}>No shopping items found.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Pressable
              style={[styles.checkbox, item.purchased && styles.checked]}
              onPress={() => dispatch(toggleItem(item.id))}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: item.purchased }}
              accessibilityLabel={`Mark ${item.name} as ${item.purchased ? 'not purchased' : 'purchased'}`}
            >
              <Text style={styles.check}>
                {item.purchased ? '✓' : ''}
              </Text>
            </Pressable>

            <View style={styles.itemInfo}>
              <Text style={item.purchased ? styles.done : styles.name}>
                {item.name}
              </Text>
              <Text style={styles.category}>
                {item.category} · Quantity: {item.quantity}
              </Text>
            </View>

            <Pressable
              onPress={() => navigation.navigate('EditItem', { itemId: item.id })}
              accessibilityRole="button"
              accessibilityLabel={`Edit ${item.name}`}
            >
              <Text style={styles.edit}>Edit</Text>
            </Pressable>

            <Pressable
              onPress={() => confirmDelete(item.id)}
              accessibilityRole="button"
              accessibilityLabel={`Delete ${item.name}`}
            >
              <Text style={styles.delete}>Delete</Text>
            </Pressable>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 20 },
  back: { color: Colors.primary, fontWeight: '700', fontSize: 16 },
  title: { fontSize: 26, fontWeight: '800', color: Colors.text, marginTop: 25 },
  subtitle: { color: Colors.textSecondary, marginVertical: 12 },
  search: { backgroundColor: Colors.white, padding: 15, borderRadius: 12, marginBottom: 12 },
  addButton: { backgroundColor: Colors.primary, padding: 15, borderRadius: 12, marginBottom: 18 },
  addText: { color: Colors.white, fontWeight: '700', textAlign: 'center' },
  item: { backgroundColor: Colors.white, padding: 13, borderRadius: 12, marginBottom: 10, flexDirection: 'row', alignItems: 'center', gap: 9 },
  checkbox: { width: 25, height: 25, borderWidth: 2, borderColor: Colors.primary, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  checked: { backgroundColor: Colors.primary },
  check: { color: Colors.white, fontWeight: '800' },
  itemInfo: { flex: 1 },
  name: { color: Colors.text, fontWeight: '700' },
  done: { color: Colors.muted, textDecorationLine: 'line-through' },
  category: { color: Colors.textSecondary, fontSize: 11, marginTop: 4 },
  edit: { color: Colors.primary, fontWeight: '700', fontSize: 12 },
  delete: { color: Colors.danger, fontWeight: '700', fontSize: 12 },
  empty: { color: Colors.textSecondary, textAlign: 'center', marginTop: 35 },
});
