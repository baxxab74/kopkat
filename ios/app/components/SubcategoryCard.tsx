import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

interface Props {
  name: string;
  image: string;
  onPress: () => void;
}

const SubcategoryCard: React.FC<Props> = ({ name, image, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: image }} style={styles.image} />
      <Text style={styles.text}>{name}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    margin: 10,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 10,
  },
  text: {
    marginTop: 6,
    fontSize: 14,
  },
});

export default SubcategoryCard;
