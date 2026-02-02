import { StyleSheet, TextInput, View } from 'react-native';
import React from 'react';
import { AntDesign } from '@expo/vector-icons';

export default function SearchBar({ onTermChange,onTermSubmit,term }) {
  return (
    <View style={styles.backgroundStyle}>
      <AntDesign style={styles.iconStyle} name="search1" size={30} color="black" />
      <TextInput
        style={styles.textinputStyle}
        onChangeText={onTermChange}
        placeholder="Ara"
        onEndEditing={onTermSubmit}
        value={term}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  backgroundStyle: {
    backgroundColor: "lightgray",
    flexDirection: "row",
    margin: 10,
    height: 50,
    alignItems: "center",
    borderRadius: 20,
  },
  iconStyle: {
    marginHorizontal: 15,
  },
  textinputStyle: {
    flex: 1,
    fontSize: 18,
  },
});
