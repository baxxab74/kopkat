import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Navigation from './app/navigation/navigation';

export default function App() {
  return (
    <SafeAreaProvider>
      <Navigation />
    </SafeAreaProvider>
  );
}
