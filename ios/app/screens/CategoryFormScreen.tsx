import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import * as ImagePicker from 'react-native-image-picker';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../navigation';
import { Category } from '../types/models';

type CategoryFormScreenRouteProp = RouteProp<RootStackParamList, 'CategoryForm'>;

const CategoryFormScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<CategoryFormScreenRouteProp>();
  const existingCategory = route.params?.category;

  const [name, setName] = useState(existingCategory?.name || '');
  const [imageUri, setImageUri] = useState<string | undefined>(existingCategory?.imageUri);

  const handleImagePick = () => {
    ImagePicker.launchImageLibrary({ mediaType: 'photo' }, (response) => {
      if (response.assets && response.assets.length > 0) {
        setImageUri(response.assets[0].uri);
      }
    });
  };

  const handleSave = () => {
    const newCategory: Category = {
      id: existingCategory?.id || Date.now().toString(),
      name,
      imageUri,
    };
    route.params?.onSave(newCategory);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Название категории</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Введите название"
      />
      <TouchableOpacity onPress={handleImagePick} style={styles.imagePicker}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.image} />
        ) : (
          <Text style={styles.imagePlaceholder}>Выбрать изображение</Text>
        )}
      </TouchableOpacity>
      <Button title="Сохранить" onPress={handleSave} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 6,
    padding: 10,
    marginBottom: 20,
  },
  imagePicker: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 6,
    padding: 10,
    marginBottom: 20,
    alignItems: 'center',
    justifyContent: 'center',
    height: 200,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 6,
  },
  imagePlaceholder: {
    color: '#888',
  },
});

export default CategoryFormScreen;
