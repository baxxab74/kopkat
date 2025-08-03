import React from 'react';
import { View, FlatList } from 'react-native';
import CategoryCard from './CategoryCard';
import { Category } from '../types/models';

type Props = {
  categories: Category[];
  onPress: (id: string) => void;
  onLongPress: (id: string) => void;
};

const CategoryList: React.FC<Props> = ({ categories, onPress, onLongPress }) => {
  return (
    <FlatList
      data={categories}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <CategoryCard
          category={item}
          onPress={() => onPress(item.id)}
          onLongPress={() => onLongPress(item.id)}
        />
      )}
      numColumns={2}
      contentContainerStyle={{ gap: 8, padding: 8 }}
      columnWrapperStyle={{ gap: 8 }}
    />
  );
};

export default CategoryList;
