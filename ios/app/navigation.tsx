import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import CategoryFormScreen from './screens/CategoryFormScreen';
import SubcategoryScreen from './screens/SubcategoryScreen';
import SubcategoryFormScreen from './screens/SubcategoryFormScreen';
import ItemListScreen from './screens/ItemListScreen';
import ItemFormScreen from './screens/ItemFormScreen';
import AboutScreen from './screens/AboutScreen';
import MapScreen from './screens/MapScreen';

export type RootStackParamList = {
  Home: undefined;
  CategoryForm: { categoryId?: string } | undefined;
  Subcategory: { categoryId: string };
  SubcategoryForm: { categoryId: string; subcategoryId?: string };
  ItemList: { categoryId: string; subcategoryId: string };
  ItemForm: { categoryId: string; subcategoryId: string; itemId?: string };
  About: undefined;
  Map: { latitude: number; longitude: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const Navigation = () => {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Категории' }} />
      <Stack.Screen name="CategoryForm" component={CategoryFormScreen} options={{ title: 'Категория' }} />
      <Stack.Screen name="Subcategory" component={SubcategoryScreen} options={{ title: 'Подкатегории' }} />
      <Stack.Screen name="SubcategoryForm" component={SubcategoryFormScreen} options={{ title: 'Подкатегория' }} />
      <Stack.Screen name="ItemList" component={ItemListScreen} options={{ title: 'Предметы' }} />
      <Stack.Screen name="ItemForm" component={ItemFormScreen} options={{ title: 'Предмет' }} />
      <Stack.Screen name="About" component={AboutScreen} options={{ title: 'О приложении' }} />
      <Stack.Screen name="Map" component={MapScreen} options={{ title: 'Карта' }} />
    </Stack.Navigator>
  );
};

export default Navigation;
