import React from 'react';
import { View, FlatList } from 'react-native';
import SubcategoryCard from './SubcategoryCard';
import { Subcategory } from '../types/models';

type Props = {
  subcategories: Subcategory[];
  onPress: (subcategory: Subcategory) => void;
  onLongPress: (subcategory: Subcategory) => void;
};

const SubcategoryList: React.FC<Props> = ({ subcategories, onPress, onLongPress }) => {
  return (
    <FlatList
      data={subcategories}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <SubcategoryCard
          subcategory={item}
          onPress={() => onPress(item)}
          onLongPress={() => onLongPress(item)}
        />
      )}
      contentContainerStyle={{ padding: 8 }}
      numColumns={2}
    />
  );
};

export default SubcategoryList;
