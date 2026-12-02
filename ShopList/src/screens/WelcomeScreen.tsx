
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Colors } from '../theme/colors';

type Props = NativeStackScreenProps<any, 'Welcome'>;

export default function WelcomeScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.logo}>shoplist.</Text>
        <View style={styles.logoDot} />
      </View>

      <View style={styles.hero}>
        <View style={styles.illustration}>
          <View style={styles.backCard} />

          <View style={styles.mainCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>My shopping</Text>
              <Text style={styles.cardDate}>TODAY</Text>
            </View>

            {[
              { name: 'Fresh groceries', done: true },
              { name: 'Coffee & essentials', done: false },
              { name: 'Household items', done: false },
            ].map((item, index) => (
              <View key={index} style={styles.previewItem}>
                <View
                  style={[
                    styles.previewCheck,
                    item.done && styles.previewChecked,
                  ]}
                >
                  {item.done && (
                    <Text style={styles.previewTick}>✓</Text>
                  )}
                </View>

                <Text
                  style={[
                    styles.previewName,
                    item.done && styles.previewDone,
                  ]}
                >
                  {item.name}
                </Text>
              </View>
            ))}

            <View style={styles.previewProgress}>
              <View style={styles.previewProgressFill} />
            </View>
            <Text style={styles.previewFooter}>1 of 3 completed</Text>
          </View>

          <View style={styles.floatingBadge}>
            <Text style={styles.badgeIcon}>✓</Text>
          </View>
        </View>

        <Text style={styles.eyebrow}>A BETTER WAY TO SHOP</Text>

        <Text style={styles.headline}>
          Shopping,{"\n"}
          <Text style={styles.headlineBlue}>made simple.</Text>
        </Text>

        <Text style={styles.description}>
          Keep everything you need in one place.
          Stay organised, shop smarter and never
          forget the little things.
        </Text>
      </View>

      <View style={styles.bottom}>
        <Pressable
          style={styles.button}
          onPress={() => navigation.replace('Home')}
        >
          <Text style={styles.buttonText}>Get started</Text>
          <Text style={styles.buttonArrow}>→</Text>
        </Pressable>

        <Text style={styles.bottomText}>
          Simple lists. Smarter shopping.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingHorizontal: 25,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
  },
  logo: {
    fontSize: 27,
    fontWeight: '800',
    letterSpacing: -1.5,
    color: Colors.text,
  },
  logoDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: Colors.primary,
    marginTop: 13,
    marginLeft: 2,
  },
  hero: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 15,
  },
  illustration: {
    height: 260,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 38,
  },
  backCard: {
    position: 'absolute',
    width: '76%',
    height: 190,
    backgroundColor: '#E8F0FF',
    borderRadius: 22,
    transform: [{ rotate: '-8deg' }],
  },
  mainCard: {
    width: '84%',
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 20,
    elevation: 7,
    shadowColor: '#193A70',
    shadowOpacity: 0.10,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 19,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
  },
  cardDate: {
    fontSize: 9,
    color: Colors.primary,
    fontWeight: '800',
    letterSpacing: 1,
  },
  previewItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  previewCheck: {
    width: 19,
    height: 19,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    marginRight: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewChecked: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  previewTick: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  previewName: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.text,
  },
  previewDone: {
    color: Colors.muted,
    textDecorationLine: 'line-through',
  },
  previewProgress: {
    height: 5,
    backgroundColor: '#EAF0FA',
    borderRadius: 10,
    marginTop: 3,
  },
  previewProgressFill: {
    width: '34%',
    height: 5,
    borderRadius: 10,
    backgroundColor: Colors.primary,
  },
  previewFooter: {
    fontSize: 10,
    color: Colors.textSecondary,
    marginTop: 9,
  },
  floatingBadge: {
    position: 'absolute',
    right: 12,
    bottom: 16,
    width: 43,
    height: 43,
    borderRadius: 15,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  badgeIcon: {
    color: Colors.white,
    fontSize: 22,
    fontWeight: '700',
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    color: Colors.primary,
    marginBottom: 15,
  },
  headline: {
    fontSize: 43,
    lineHeight: 51,
    fontWeight: '800',
    letterSpacing: -2,
    textAlign: 'center',
    color: Colors.text,
  },
  headlineBlue: {
    color: Colors.primary,
  },
  description: {
    fontSize: 14,
    lineHeight: 23,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 17,
    maxWidth: 300,
  },
  bottom: {
    paddingBottom: 18,
  },
  button: {
    height: 58,
    backgroundColor: Colors.primary,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  buttonArrow: {
    color: Colors.white,
    fontSize: 21,
    marginLeft: 12,
  },
  bottomText: {
    textAlign: 'center',
    fontSize: 11,
    color: Colors.muted,
    marginTop: 17,
  },
});
