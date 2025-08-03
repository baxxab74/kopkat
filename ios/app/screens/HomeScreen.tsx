import React, { useEffect, useState } from 'react';
import { View, FlatList, TouchableOpacity, Text, Image, Alert, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { loadData, saveData } from '../storage/storage';
import { Category } from '../types/models';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';

const HomeScreen = () => {
  const navigation = useNavigation();
  const [categories, setCategories] = useState<Category[]>([]);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchData = async () => {
      const data = await loadData('categories');
      if (data) setCategories(data);
    };
    const unsubscribe = navigation.addListener('focus', fetchData);
    return unsubscribe;
  }, [navigation]);

  const handleAddCategory = () => {
    navigation.navigate('CategoryFormScreen', { mode: 'add' });
  };

  const handleEditCategory = (category: Category) => {
    navigation.navigate('CategoryFormScreen', { mode: 'edit', category });
  };

  const handleDeleteCategory = (id: string) => {
    Alert.alert(t('deleteCategory'), t('confirmDelete'), [
      { text: t('cancel'), style: 'cancel' },
      {
        text: t('delete'),
        style: 'destructive',
        onPress: async () => {
          const newCategories = categories.filter(cat => cat.id !== id);
          setCategories(newCategories);
          await saveData('categories', newCategories);
        },
      },
    ]);
  };

  const renderCategory = ({ item }: { item: Category }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('SubcategoryScreen', { categoryId: item.id })}
      onLongPress={() =>
        Alert.alert(item.name, '', [
          { text: t('edit'), onPress: () => handleEditCategory(item) },
          { text: t('delete'), onPress: () => handleDeleteCategory(item.id), style: 'destructive' },
          { text: t('cancel'), style: 'cancel' },
        ])
      }
      style={styles.card}
    >
      {item.image && <Image source={{ uri: item.image }} style={styles.image} />}
      <Text style={styles.name}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {categories.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>{t('noCategories')}</Text>
          <TouchableOpacity onPress={handleAddCategory} style={styles.addButton}>
            <Ionicons name="add" size={24} color="white" />
            <Text style={styles.addText}>{t('addCategory')}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={categories}
            keyExtractor={(item) => item.id}
            renderItem={renderCategory}
            numColumns={2}
            contentContainerStyle={styles.list}
          />
          <TouchableOpacity onPress={handleAddCategory} style={styles.floatingButton}>
            <Ionicons name="add" size={28} color="white" />
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
  },
  list: {
    paddingBottom: 80,
  },
  card: {
    flex: 1,
    margin: 8,
    backgroundColor: '#ddd',
    borderRadius: 12,
    alignItems: 'center',
    padding: 12,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginBottom: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  floatingButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    backgroundColor: '#007bff',
    borderRadius: 28,
    padding: 16,
    elevation: 3,
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 16,
  },
  addText: {
    color: 'white',
    marginLeft: 8,
    fontSize: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#888',
    marginBottom: 12,
  },
});
