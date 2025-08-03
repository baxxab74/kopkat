import React from 'react';
import { TouchableOpacity } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';

import HomeScreen from '../screens/HomeScreen';
import AddCategoryScreen from '../screens/AddCategoryScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={({ navigation }) => ({
            headerTitle: 'KopKat',
            headerTitleAlign: 'center',
            headerLeft: () => (
              <TouchableOpacity onPress={() => alert('Открыть меню')} style={{ marginLeft: 16 }}>
                <Icon name="menu-outline" size={24} color="#007aff" />
              </TouchableOpacity>
            ),
            headerRight: () => (
              <TouchableOpacity
                onPress={() => navigation.navigate('AddCategory')}
                style={{ marginRight: 16 }}
              >
                <Icon name="add" size={28} color="#007aff" />
              </TouchableOpacity>
            ),
          })}
        />
        <Stack.Screen
          name="AddCategory"
          component={AddCategoryScreen}
          options={{
            title: 'Добавить категорию',
            headerTitleAlign: 'center',
            headerBackTitleVisible: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
