
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

import { RootState } from '../store/store';
import { Colors } from '../theme/colors';

export default function HomeScreen({ navigation }: any) {
  const items = useSelector((state: RootState) => state.shopping.items);

  const completed = items.filter(item => item.purchased).length;
  const remaining = items.length - completed;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>shoplist.</Text>
          <Text style={styles.subtitle}>Shopping made simple.</Text>
        </View>

        <Pressable onPress={() => navigation.navigate('Settings')}>
          <Text style={styles.settings}>⚙</Text>
        </Pressable>
      </View>

      <Pressable
        style={styles.backButton}
        onPress={() => navigation.replace('Welcome')}
      >
        <Text style={styles.backText}>← Back to Welcome</Text>
      </Pressable>

      <View style={styles.card}>
        <Text style={styles.label}>MY SHOPPING LIST</Text>
        <Text style={styles.title}>Stay organised.</Text>
        <Text style={styles.description}>
          Everything you need, all in one place.
        </Text>

        <View style={styles.stats}>
          <Text style={styles.stat}>Total: {items.length}</Text>
          <Text style={styles.stat}>Remaining: {remaining}</Text>
          <Text style={styles.stat}>Bought: {completed}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Quick actions</Text>

      <Pressable
        style={styles.primaryButton}
        onPress={() => navigation.navigate('AddItem')}
      >
        <Text style={styles.primaryText}>+ Add an item</Text>
      </Pressable>

      <Pressable
        style={styles.secondaryButton}
        onPress={() => navigation.navigate('ShoppingList')}
      >
        <Text style={styles.secondaryText}>View shopping list →</Text>
      </Pressable>

      <Pressable
        style={styles.secondaryButton}
        onPress={() => navigation.navigate('Settings')}
      >
        <Text style={styles.secondaryText}>Settings →</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    fontSize: 30,
    fontWeight: '800',
    color: Colors.primary,
  },
  subtitle: {
    color: Colors.textSecondary,
    marginTop: 5,
  },
  settings: {
    fontSize: 25,
    color: Colors.primary,
  },
  backButton: {
    marginBottom: 22,
    alignSelf: 'flex-start',
    paddingVertical: 8,
  },
  backText: {
    color: Colors.primary,
    fontWeight: '700',
    fontSize: 14,
  },
  card: {
    backgroundColor: Colors.white,
    padding: 22,
    borderRadius: 20,
    marginBottom: 35,
  },
  label: {
    color: Colors.primary,
    fontSize: 11,
    fontWeight: '700',
  },
  title: {
    fontSize: 25,
    fontWeight: '800',
    color: Colors.text,
    marginTop: 12,
  },
  description: {
    color: Colors.textSecondary,
    marginTop: 8,
  },
  stats: {
    marginTop: 25,
    gap: 12,
  },
  stat: {
    color: Colors.text,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 15,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryText: {
    color: Colors.white,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: Colors.white,
    padding: 17,
    borderRadius: 14,
    marginBottom: 12,
  },
  secondaryText: {
    color: Colors.text,
    fontWeight: '600',
  },
});
