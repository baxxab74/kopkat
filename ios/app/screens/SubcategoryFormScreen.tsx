import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation';
import { saveData, loadData } from '../storage/storage';
import { Subcategory, Field } from '../types/models';

type SubcategoryFormScreenRouteProp = RouteProp<RootStackParamList, 'SubcategoryForm'>;
type SubcategoryFormScreenNavigationProp = StackNavigationProp<RootStackParamList, 'SubcategoryForm'>;

export default function SubcategoryFormScreen() {
  const navigation = useNavigation<SubcategoryFormScreenNavigationProp>();
  const route = useRoute<SubcategoryFormScreenRouteProp>();
  const { categoryId, subcategory } = route.params;

  const [name, setName] = useState(subcategory ? subcategory.name : '');
  const [fields, setFields] = useState<Field[]>(subcategory ? subcategory.fields : []);

  const handleAddField = () => {
    setFields([...fields, { id: Date.now().toString(), name: '', type: 'text' }]);
  };

  const handleFieldChange = (index: number, key: keyof Field, value: string) => {
    const newFields = [...fields];
    newFields[index][key] = value;
    setFields(newFields);
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Ошибка', 'Введите название подкатегории');
      return;
    }

    const newSubcategory: Subcategory = {
      id: subcategory ? subcategory.id : Date.now().toString(),
      name,
      fields,
    };

    const data = await loadData();
    const category = data.categories.find(c => c.id === categoryId);
    if (category) {
      if (subcategory) {
        const index = category.subcategories.findIndex(s => s.id === subcategory.id);
        category.subcategories[index] = newSubcategory;
      } else {
        category.subcategories.push(newSubcategory);
      }
      await saveData(data);
      navigation.goBack();
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Название подкатегории:</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Введите название"
      />

      <Text style={styles.label}>Поля:</Text>
      {fields.map((field, index) => (
        <View key={field.id} style={styles.fieldRow}>
          <TextInput
            style={styles.fieldInput}
            value={field.name}
            onChangeText={(text) => handleFieldChange(index, 'name', text)}
            placeholder="Название поля"
          />
          <TextInput
            style={styles.fieldInput}
            value={field.type}
            onChangeText={(text) => handleFieldChange(index, 'type', text)}
            placeholder="Тип (text, number, date, select, geo)"
          />
        </View>
      ))}

      <Button title="Добавить поле" onPress={handleAddField} />
      <Button title="Сохранить" onPress={handleSave} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    marginBottom: 12,
    borderRadius: 4,
  },
  fieldRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  fieldInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 4,
  },
});
