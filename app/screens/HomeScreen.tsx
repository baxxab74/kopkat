import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  Modal,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/Ionicons';
import { useIsFocused } from '@react-navigation/native';

export default function HomeScreen({ navigation }) {
  const [categories, setCategories] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const isFocused = useIsFocused();

  useEffect(() => {
    loadCategories();
  }, [isFocused]);

  const loadCategories = async () => {
    const stored = await AsyncStorage.getItem('categories');
    if (stored) {
      setCategories(JSON.parse(stored));
    } else {
      setCategories([]);
    }
  };

  const handleSave = () => {
    loadCategories();
  };

  const handleLongPress = (item) => {
    setSelectedCategory(item);
    setModalVisible(true);
    setConfirmVisible(false);
  };

  const editCategory = () => {
    setModalVisible(false);
    navigation.navigate('AddCategory', {
      isEdit: true,
      category: selectedCategory,
      onSave: handleSave,
    });
  };

  const askDeleteCategory = () => {
    setConfirmVisible(true);
  };

  const deleteCategory = async () => {
    setModalVisible(false);
    setConfirmVisible(false);
    const updated = categories.filter((cat) => cat.id !== selectedCategory.id);
    setCategories(updated);
    await AsyncStorage.setItem('categories', JSON.stringify(updated));
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.categoryCard}
      onLongPress={() => handleLongPress(item)}
      onPress={() => {
        // пока пусто
      }}
    >
      {item.imageUri ? (
        <Image source={{ uri: item.imageUri }} style={styles.categoryImage} />
      ) : (
        <View style={[styles.categoryImage, { backgroundColor: '#ddd' }]} />
      )}
      <View style={styles.categoryInfo}>
        <Text style={styles.categoryTitle}>{item.title}</Text>
        <Text style={styles.categoryDescription}>{item.description}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {categories.length === 0 ? (
        <View style={styles.emptyContainer}>
          <TouchableOpacity
            style={styles.addButtonLarge}
            onPress={() =>
              navigation.navigate('AddCategory', { onSave: handleSave })
            }
          >
            <Text style={styles.addButtonTextLarge}>+</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={categories}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          style={{ marginTop: 0 }}
        />
      )}

      {/* Модалка с выбором действия */}
      <Modal
        transparent
        visible={modalVisible && !confirmVisible}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TouchableOpacity style={styles.modalButton} onPress={editCategory}>
              <Icon name="create-outline" size={24} color="#4CAF50" />
              <Text style={[styles.modalButtonText, { color: '#4CAF50' }]}>
                Редактировать
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalButton}
              onPress={askDeleteCategory}
            >
              <Icon name="trash-outline" size={24} color="#F44336" />
              <Text style={[styles.modalButtonText, { color: '#F44336' }]}>
                Удалить
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => setModalVisible(false)}
            >
              <Icon name="close-outline" size={24} color="#999" />
              <Text style={[styles.modalButtonText, { color: '#999' }]}>
                Отмена
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Модалка подтверждения удаления */}
      <Modal
        transparent
        visible={modalVisible && confirmVisible}
        animationType="fade"
        onRequestClose={() => setConfirmVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.confirmContent}>
            <Text style={styles.confirmText}>
              Вы точно хотите удалить категорию?
            </Text>

            <View style={styles.confirmButtonsRow}>
              <TouchableOpacity
                style={[styles.confirmButton, { backgroundColor: '#F44336' }]}
                onPress={deleteCategory}
              >
                <Text style={[styles.confirmButtonText, { color: '#fff' }]}>
                  Удалить
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.confirmButton, { backgroundColor: '#999' }]}
                onPress={() => setConfirmVisible(false)}
              >
                <Text style={[styles.confirmButtonText, { color: '#fff' }]}>
                  Отмена
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  addButtonLarge: {
    width: 100,
    height: 100,
    backgroundColor: '#eee',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonTextLarge: { fontSize: 48, color: '#666' },
  listContainer: { paddingTop: 5, paddingHorizontal: 5, paddingBottom: 45 },
  categoryCard: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    borderRadius: 5,
    marginBottom: 5,
    paddingVertical: 6,
    paddingLeft: 10,
    paddingRight: 10,
    elevation: 2,
    alignItems: 'center',
  },
  categoryImage: {
    width: 60,
    height: 60,
    borderRadius: 5,
    marginRight: 15,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  categoryInfo: { flex: 1 },
  categoryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  categoryDescription: {
    fontSize: 14,
    color: '#666',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 25,
    paddingHorizontal: 20,
    width: 280,
    alignItems: 'stretch',
  },
  modalButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalButtonText: {
    marginLeft: 15,
    fontSize: 17,
    fontWeight: '600',
  },

  confirmContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 25,
    paddingHorizontal: 25,
    width: 280,
    alignItems: 'center',
  },
  confirmText: {
    fontSize: 17,
    marginBottom: 25,
    color: '#333',
    textAlign: 'center',
  },
  confirmButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  confirmButton: {
    flex: 1,
    marginHorizontal: 6,
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});