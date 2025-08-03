import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Item } from '../types/models';
import { loadData } from '../storage/storage';

const ItemListScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { categoryId, subcategoryId } = route.params as {
    categoryId: string;
    subcategoryId: string;
  };

  const [items, setItems] = React.useState<Item[]>([]);

  React.useEffect(() => {
    const fetchItems = async () => {
      const allData = await loadData();
      const itemsList = allData.items.filter(
        (item) => item.categoryId === categoryId && item.subcategoryId === subcategoryId
      );
      setItems(itemsList);
    };
    fetchItems();
  }, [categoryId, subcategoryId]);

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() =>
              navigation.navigate('ItemForm' as never, {
                categoryId,
                subcategoryId,
                itemId: item.id,
              } as never)
            }
          >
            <Text style={styles.title}>{item.fields?.[0]?.value || 'Без названия'}</Text>
          </TouchableOpacity>
        )}
      />
      <TouchableOpacity
        style={styles.addButton}
        onPress={() =>
          navigation.navigate('ItemForm' as never, {
            categoryId,
            subcategoryId,
          } as never)
        }
      >
        <Text style={styles.addButtonText}>＋ Добавить предмет</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ItemListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  item: {
    padding: 12,
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
    marginVertical: 6,
  },
  title: {
    fontSize: 16,
  },
  addButton: {
    padding: 14,
    backgroundColor: '#2196F3',
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
