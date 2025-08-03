import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  TouchableOpacity,
  Image,
  StyleSheet,
  PermissionsAndroid,
  Platform,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { launchImageLibrary } from 'react-native-image-picker';

export default function AddCategoryScreen({ navigation, route }) {
  const isEdit = route.params?.isEdit;
  const category = route.params?.category;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUri, setImageUri] = useState(null);

  useEffect(() => {
    if (isEdit && category) {
      setTitle(category.title || '');
      setDescription(category.description || '');
      setImageUri(category.imageUri || null);
    }
  }, [isEdit, category]);

  const requestPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES || PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const pickImage = async () => {
    const hasPermission = await requestPermission();
    if (!hasPermission) {
      Alert.alert('Нет доступа к галерее');
      return;
    }

    launchImageLibrary(
      { mediaType: 'photo', quality: 0.7, selectionLimit: 1 },
      (response) => {
        if (response.didCancel) return;
        if (response.errorCode) {
          Alert.alert('Ошибка при выборе изображения');
          return;
        }
        const uri = response.assets?.[0]?.uri;
        if (uri) setImageUri(uri);
      }
    );
  };

  const saveCategory = async () => {
    if (!title.trim()) {
      alert('Введите название категории');
      return;
    }

    try {
      const stored = await AsyncStorage.getItem('categories');
      const categories = stored ? JSON.parse(stored) : [];

      if (isEdit) {
        const updated = categories.map((cat) =>
          cat.id === category.id ? { ...cat, title, description, imageUri } : cat
        );
        await AsyncStorage.setItem('categories', JSON.stringify(updated));
      } else {
        const newCategory = {
          id: Date.now().toString(),
          title,
          description,
          imageUri,
        };
        await AsyncStorage.setItem(
          'categories',
          JSON.stringify([...categories, newCategory])
        );
      }

      if (route.params?.onSave) route.params.onSave();
      navigation.goBack();
    } catch (error) {
      console.log('Ошибка сохранения:', error);
      alert('Ошибка при сохранении');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <TouchableOpacity style={styles.imageWrapper} onPress={pickImage}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.image} />
          ) : (
            <View style={styles.placeholder}>
              <Text style={{ color: '#666', fontSize: 12, textAlign: 'center' }}>
                Без изображения
              </Text>
            </View>
          )}
        </TouchableOpacity>

        <View style={styles.inputsColumn}>
          <View style={styles.inputGroup}>
            <Text style={styles.floatingLabel}>Название категории</Text>
            <TextInput
              style={styles.input}
              value={title}
              onChangeText={setTitle}
              placeholder="Введите название"
              placeholderTextColor="#aaa"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.floatingLabel}>Описание</Text>
            <TextInput
              style={[styles.input, styles.descriptionInput]}
              value={description}
              onChangeText={setDescription}
              placeholder="Введите описание"
              placeholderTextColor="#aaa"
              multiline
            />
          </View>
        </View>
      </View>

      <View style={styles.buttons}>
        <Pressable style={styles.buttonGray} onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>Отмена</Text>
        </Pressable>
        <View style={{ width: 20 }} />
        <Pressable style={styles.buttonBlue} onPress={saveCategory}>
          <Text style={styles.buttonText}>Сохранить</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },

  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  imageWrapper: {
    width: 120,
    height: 120,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  image: {
    width: '100%',
    height: '100%',
    borderRadius: 6,
  },

  placeholder: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
  },

  inputsColumn: {
    flex: 1,
  },

  inputGroup: {
    marginBottom: 14,
  },

  floatingLabel: {
    position: 'absolute',
    top: -10,
    left: 10,
    backgroundColor: '#fff',
    paddingHorizontal: 4,
    fontSize: 12,
    color: '#666',
    zIndex: 1,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 16,
    color: '#000',
  },

  descriptionInput: {
    height: 70,
    textAlignVertical: 'top',
  },

  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 40,
  },

  buttonGray: {
    backgroundColor: '#999',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 6,
  },

  buttonBlue: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 6,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
