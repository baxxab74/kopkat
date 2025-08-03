import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import Navigation from './navigation';
import { useColorScheme } from 'react-native';
import { lightTheme, darkTheme } from './themes/colors';
import './i18n';

const App = () => {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? darkTheme : lightTheme;

  return (
    <NavigationContainer theme={theme}>
      <StatusBar barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'} />
      <Navigation />
    </NavigationContainer>
  );
};

export default App;
