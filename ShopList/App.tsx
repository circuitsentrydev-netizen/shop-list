
import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { View, Text, ActivityIndicator } from 'react-native';

import { store, persistor } from './src/store/store';
import { Colors } from './src/theme/colors';

function LoadingScreen() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background,
      }}
    >
      <ActivityIndicator size="large" color={Colors.primary} />
      <Text style={{ marginTop: 12, color: Colors.textSecondary }}>
        Preparing your shopping experience...
      </Text>
    </View>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingScreen />} persistor={persistor}>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: Colors.background,
          }}
        >
          <Text style={{ fontSize: 28, fontWeight: '700', color: Colors.primary }}>
            ShopList
          </Text>
          <Text style={{ color: Colors.textSecondary, marginTop: 8 }}>
            Your shopping, organised.
          </Text>
        </View>
      </PersistGate>
    </Provider>
  );
}
