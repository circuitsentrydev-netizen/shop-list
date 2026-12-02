
import React from 'react';
import {View,Text,StyleSheet,Pressable,StatusBar,} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../theme/colors';

export default function HomeScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content"/>

      <View style={styles.header}>
        <Text style={styles.logo}>shoplist.</Text>
        <Text style={styles.greeting}>Your shopping, organised.</Text>
      </View>

      <View style={styles.summary}>
        <Text style={styles.summaryLabel}>YOUR SHOPPING LIST</Text>
        <Text style={styles.summaryTitle}>Ready when you are.</Text>
        <Text style={styles.summaryDescription}>
          Keep everything you need in one simple place.
        </Text>

        <View style={styles.progressTrack}>
          <View style={styles.progressFill} />
        </View>
        <Text style={styles.progressText}>Start by adding your first item</Text>
      </View>

      <View style={styles.emptyState}>
        <View style={styles.iconCircle}>
          <Text style={styles.basket}>🛒</Text>
        </View>
        <Text style={styles.emptyTitle}>Your list is empty</Text>
        <Text style={styles.emptyDescription}>
          Add the things you need and we'll keep your shopping organised.
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => navigation.navigate('AddItem')}
        >
          <Text style={styles.buttonText}>+ Add your first item</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 24,
  },
  header: {
    paddingTop: 24,
    marginBottom: 32,
  },
  logo: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: -1,
  },
  greeting: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 6,
  },
  summary: {
    backgroundColor: Colors.surface,
    padding: 22,
    borderRadius: 22,
    marginBottom: 48,
  },
  summaryLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textSecondary,
    letterSpacing: 1.2,
  },
  summaryTitle: {
    fontSize: 23,
    fontWeight: '800',
    color: Colors.text,
    marginTop: 12,
  },
  summaryDescription: {
    color: Colors.textSecondary,
    fontSize: 14,
    marginTop: 8,
    lineHeight: 21,
  },
  progressTrack: {
    height: 7,
    backgroundColor: Colors.primaryLight,
    borderRadius: 10,
    marginTop: 22,
  },
  progressFill: {
    width: '0%',
    height: 7,
    backgroundColor: Colors.primary,
    borderRadius: 10,
  },
  progressText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 10,
  },
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  iconCircle: {
    width: 88,
    height: 88,
    borderRadius: 28,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  basket: {
    fontSize: 36,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.text,
  },
  emptyDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 10,
    maxWidth: 280,
  },
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 14,
    marginTop: 26,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 15,
  },
});
