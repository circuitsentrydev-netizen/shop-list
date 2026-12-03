
import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';

import { addItem } from '../features/shopping/shoppingSlice';
import { Colors } from '../theme/colors';

const categories = [
  'Groceries', 'Electronics', 'Household',
  'Personal Care', 'Clothing', 'Other',
] as const;

export default function AddItemScreen({ navigation }: any) {
  const dispatch = useDispatch();

  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [category, setCategory] = useState<(typeof categories)[number]>('Groceries');

  const saveItem = () => {
    const amount = Number(quantity);

    if (!name.trim() || !Number.isInteger(amount) || amount < 1) {
      Alert.alert('Check your details', 'Enter an item name and a valid quantity.');
      return;
    }

    dispatch(addItem({
      name: name.trim(),
      quantity: amount,
      category,
    }));

    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Pressable onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back</Text>
      </Pressable>

      <Text style={styles.title}>Add an item</Text>
      <Text style={styles.subtitle}>What do you need to buy?</Text>

      <TextInput
        style={styles.input}
        placeholder="Item name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Quantity"
        value={quantity}
        onChangeText={setQuantity}
        keyboardType="number-pad"
      />

      <Text style={styles.label}>Choose a category</Text>

      <View style={styles.categories}>
        {categories.map(item => (
          <Pressable
            key={item}
            onPress={() => setCategory(item)}
            style={[
              styles.category,
              category === item && styles.selected,
            ]}
          >
            <Text style={category === item ? styles.selectedText : styles.categoryText}>
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.button} onPress={saveItem}>
        <Text style={styles.buttonText}>Save item</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 24 },
  back: { color: Colors.primary, fontSize: 16, fontWeight: '600' },
  title: { fontSize: 27, fontWeight: '800', color: Colors.text, marginTop: 30 },
  subtitle: { color: Colors.textSecondary, marginVertical: 12 },
  input: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginTop: 15,
    color: Colors.text,
  },
  label: { fontWeight: '700', color: Colors.text, marginTop: 25 },
  categories: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 15 },
  category: { padding: 12, backgroundColor: Colors.white, borderRadius: 10 },
  selected: { backgroundColor: Colors.primary },
  categoryText: { color: Colors.textSecondary },
  selectedText: { color: Colors.white, fontWeight: '700' },
  button: {
    backgroundColor: Colors.primary,
    padding: 17,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: { color: Colors.white, fontWeight: '700' },
});
