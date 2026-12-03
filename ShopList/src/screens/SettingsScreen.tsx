
import React from 'react';
import { View, Text, Pressable, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';

import { clearPurchased, clearAllItems } from '../features/shopping/shoppingSlice';
import { Colors } from '../theme/colors';

export default function SettingsScreen({ navigation }: any) {
  const dispatch = useDispatch();

  return (
    <SafeAreaView style={styles.container}>
      <Pressable onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back</Text>
      </Pressable>

      <Text style={styles.title}>Settings</Text>
      <Text style={styles.subtitle}>Manage your shopping list.</Text>

      <Pressable
        style={styles.button}
        onPress={() => dispatch(clearPurchased())}
      >
        <Text style={styles.buttonText}>Clear purchased items</Text>
      </Pressable>

      <Pressable
        style={styles.dangerButton}
        onPress={() =>
          Alert.alert('Clear everything?', 'This will delete all your items.', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Delete', style: 'destructive', onPress: () => dispatch(clearAllItems()) },
          ])
        }
      >
        <Text style={styles.dangerText}>Clear entire list</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.buttonText}>Back to home</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 24 },
  back: { color: Colors.primary, fontSize: 16, fontWeight: '700' },
  title: { fontSize: 28, fontWeight: '800', color: Colors.text, marginTop: 30 },
  subtitle: { color: Colors.textSecondary, marginTop: 8, marginBottom: 30 },
  button: { backgroundColor: Colors.white, padding: 18, borderRadius: 12, marginBottom: 12 },
  buttonText: { color: Colors.text, fontWeight: '600' },
  dangerButton: { backgroundColor: '#FEF2F2', padding: 18, borderRadius: 12, marginBottom: 12 },
  dangerText: { color: Colors.danger, fontWeight: '700' },
});
