import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import { CategoryCard } from '../components/CategoryCard';
import { useTranslation } from 'react-i18next';

type Props = NativeStackScreenProps<RootStackParamList, 'SubcategoryScreen'>;

export const SubcategoryScreen: React.FC<Props> = ({ route, navigation }) => {
  const { categoryId } = route.params;
  const { t } = useTranslation();

  const subcategories = []; // Заглушка. В будущем получим из хранилища по categoryId

  const handleAdd = () => {
    navigation.navigate('SubcategoryFormScreen', { categoryId });
  };

  const handlePress = (subcategoryId: string) => {
    navigation.navigate('ItemListScreen', { subcategoryId });
  };

  const handleLongPress = (subcategoryId: string) => {
    navigation.navigate('SubcategoryFormScreen', { categoryId, subcategoryId });
  };

  return (
    <View style={styles.container}>
      {subcategories.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>{t('no_subcategories')}</Text>
        </View>
      ) : (
        <FlatList
          data={subcategories}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CategoryCard
              title={item.name}
              image={item.image}
              onPress={() => handlePress(item.id)}
              onLongPress={() => handleLongPress(item.id)}
            />
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#888',
  },
});
