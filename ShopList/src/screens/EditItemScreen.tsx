
import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

import { RootState } from '../store/store';
import { updateItem } from '../features/shopping/shoppingSlice';
import { Colors } from '../theme/colors';

export default function EditItemScreen({ navigation, route }: any) {
  const dispatch = useDispatch();
  const { itemId } = route.params;

  const item = useSelector((state: RootState) =>
    state.shopping.items.find(item => item.id === itemId)
  );

  const [name, setName] = useState(item?.name ?? '');
  const [quantity, setQuantity] = useState(String(item?.quantity ?? 1));

  const saveChanges = () => {
    const amount = Number(quantity);

    if (!item || !name.trim() || !Number.isInteger(amount) || amount < 1) {
      Alert.alert('Invalid details', 'Enter a name and a valid quantity.');
      return;
    }

    dispatch(updateItem({
      id: itemId,
      name: name.trim(),
      quantity: amount,
    }));

    Alert.alert('Updated', 'Your item has been updated.');
    navigation.goBack();
  };

  if (!item) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Item not found.</Text>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Go back</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Pressable onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back</Text>
      </Pressable>

      <Text style={styles.title}>Edit item</Text>
      <Text style={styles.subtitle}>Update your shopping details.</Text>

      <Text style={styles.label}>ITEM NAME</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Item name"
      />

      <Text style={styles.label}>QUANTITY</Text>
      <TextInput
        style={styles.input}
        value={quantity}
        onChangeText={setQuantity}
        keyboardType="number-pad"
        placeholder="Quantity"
      />

      <Pressable style={styles.button} onPress={saveChanges}>
        <Text style={styles.buttonText}>Save changes</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 24 },
  back: { color: Colors.primary, fontWeight: '700', fontSize: 16 },
  title: { fontSize: 27, fontWeight: '800', color: Colors.text, marginTop: 30 },
  subtitle: { color: Colors.textSecondary, marginTop: 8, marginBottom: 25 },
  label: { color: Colors.textSecondary, fontSize: 12, fontWeight: '700', marginTop: 18, marginBottom: 8 },
  input: { backgroundColor: Colors.white, padding: 16, borderRadius: 12, color: Colors.text },
  button: { backgroundColor: Colors.primary, padding: 17, borderRadius: 12, alignItems: 'center', marginTop: 30 },
  buttonText: { color: Colors.white, fontWeight: '700' },
});
