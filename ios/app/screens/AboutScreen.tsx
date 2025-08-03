// app/screens/AboutScreen.tsx

import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const AboutScreen = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>О приложении</Text>
      <Text style={styles.text}>Приложение "КопКат" версии 1.0</Text>
      <Text style={styles.text}>Разработчик: Дмитрий Паладий</Text>
      <Text style={styles.text}>Компания: Di-Max</Text>
      <Text style={styles.text}>Email: baxxab.dimax@gmail.com</Text>
      <Text style={styles.text}>
        Приложение предназначено для коллекционирования находок. Все данные хранятся локально на вашем устройстве.
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  text: {
    fontSize: 16,
    marginBottom: 10,
  },
});

export default AboutScreen;
