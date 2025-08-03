import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useRoute } from '@react-navigation/native';
import { getCurrentPosition } from '../utils/helpers';
import { ItemField } from '../types/models';

const ItemFormScreen = () => {
  const route = useRoute();
  const { subcategoryId, fields }: { subcategoryId: string; fields: ItemField[] } = route.params as any;

  const [formData, setFormData] = useState<{ [key: string]: any }>({});
  const [images, setImages] = useState<string[]>([]);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);

  const handleFieldChange = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleAddImage = async (fromCamera: boolean) => {
    const result = fromCamera
      ? await launchCamera({ mediaType: 'photo', includeBase64: true })
      : await launchImageLibrary({ mediaType: 'photo', includeBase64: true });

    if (result.assets && result.assets[0]?.uri) {
      setImages([...images, result.assets[0].uri]);
    }
  };

  const handleGetLocation = async () => {
    const pos = await getCurrentPosition();
    if (pos) {
      setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
    }
  };

  const handleSave = () => {
    // Сохраняем предмет (позже будет логика)
    console.log('Saving item:', { formData, images, location });
  };

  return (
    <ScrollView style={{ padding: 16 }}>
      {fields.map((field) => (
        <View key={field.id} style={{ marginBottom: 12 }}>
          <Text>{field.name}</Text>
          <TextInput
            style={{
              borderWidth: 1,
              borderColor: '#ccc',
              borderRadius: 8,
              padding: 8,
              marginTop: 4,
            }}
            keyboardType={field.type === 'number' ? 'numeric' : 'default'}
            onChangeText={(text) => handleFieldChange(field.id, text)}
          />
        </View>
      ))}

      <View style={{ marginBottom: 16 }}>
        <Text>Изображения</Text>
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
          <Button title="Камера" onPress={() => handleAddImage(true)} />
          <Button title="Галерея" onPress={() => handleAddImage(false)} />
        </View>
        <ScrollView horizontal style={{ marginTop: 8 }}>
          {images.map((uri, index) => (
            <Image
              key={index}
              source={{ uri }}
              style={{ width: 100, height: 100, marginRight: 8 }}
            />
          ))}
        </ScrollView>
      </View>

      <View style={{ marginBottom: 16 }}>
        <Text>Геолокация</Text>
        <Button title="Получить координаты" onPress={handleGetLocation} />
        {location && (
          <Text style={{ marginTop: 8 }}>
            Широта: {location.lat}, Долгота: {location.lng}
          </Text>
        )}
      </View>

      <Button title="Сохранить предмет" onPress={handleSave} />
    </ScrollView>
  );
};

export default ItemFormScreen;
