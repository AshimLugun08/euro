import React from 'react';
import { View, ScrollView, Image, StyleSheet } from 'react-native';

const images = [
  { uri: 'https://picsum.photos/id/1018/200/120' },
  { uri: 'https://picsum.photos/id/1015/200/120' },
  { uri: 'https://picsum.photos/id/1016/200/120' },
];

const ImageScrollScreen = () => {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollContainer}>
      {images.map((img, index) => (
        <Image key={index} source={img} style={styles.thumbImage} />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#fff',
  },
  thumbImage: {
    width: 200,
    height: 120,
    marginRight: 10,
    borderRadius: 8,
  },
});

export default ImageScrollScreen;
