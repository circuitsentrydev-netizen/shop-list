
import React from 'react';
import { View, Text, Pressable, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';

import { RootState } from '../store/store';
import { toggleItem, deleteItem } from '../features/shopping/shoppingSlice';
import { Colors } from '../theme/colors';

export default function ShoppingListScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.shopping.items);

  return (
    <SafeAreaView style={styles.container}>
      <Pressable onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back</Text>
      </Pressable>

      <Text style={styles.title}>My shopping list</Text>

      <Pressable
        style={styles.addButton}
        onPress={() => navigation.navigate('AddItem')}
      >
        <Text style={styles.addText}>+ Add item</Text>
      </Pressable>

      <FlatList
        data={items}
        keyExtractor={item => item.id}
        ListEmptyComponent={<Text style={styles.empty}>Your list is empty.</Text>}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Pressable
              style={styles.itemInfo}
              onPress={() => dispatch(toggleItem(item.id))}
            >
              <Text style={item.purchased ? styles.done : styles.name}>
                {item.name} × {item.quantity}
              </Text>
              <Text style={styles.category}>{item.category}</Text>
            </Pressable>

            <Pressable onPress={() => dispatch(deleteItem(item.id))}>
              <Text style={styles.delete}>Delete</Text>
            </Pressable>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 24 },
  back: { color: Colors.primary, fontWeight: '700', fontSize: 16 },
  title: { fontSize: 26, fontWeight: '800', color: Colors.text, marginVertical: 25 },
  addButton: { backgroundColor: Colors.primary, padding: 15, borderRadius: 12, marginBottom: 20 },
  addText: { color: Colors.white, textAlign: 'center', fontWeight: '700' },
  empty: { color: Colors.textSecondary, textAlign: 'center', marginTop: 40 },
  item: { backgroundColor: Colors.white, padding: 16, borderRadius: 12, marginBottom: 10, flexDirection: 'row', alignItems: 'center' },
  itemInfo: { flex: 1 },
  name: { color: Colors.text, fontWeight: '700' },
  done: { color: Colors.muted, textDecorationLine: 'line-through' },
  category: { color: Colors.textSecondary, fontSize: 12, marginTop: 5 },
  delete: { color: Colors.danger, fontWeight: '600' },
});
