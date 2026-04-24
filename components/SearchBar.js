// components/SearchBar.js
import React from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';

const ACCENT = '#ee4d2d';

const SearchBar = ({ value, onChangeText, onClear, resultCount }) => (
  <View style={styles.wrapper}>
    <View style={styles.inputRow}>
      <Text style={styles.icon}>🔍</Text>
      <TextInput
        style={styles.input}
        placeholder="Cari produk..."
        placeholderTextColor="#bbb"
        value={value}
        onChangeText={onChangeText}
        returnKeyType="search"
        clearButtonMode="never"
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={onClear} style={styles.clearBtn}>
          <Text style={styles.clearText}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
    {value.length > 0 && (
      <Text style={styles.resultHint}>
        {resultCount} produk ditemukan untuk "{value}"
      </Text>
    )}
  </View>
);

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#fff',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 42,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  icon: { fontSize: 15, marginRight: 6 },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#222',
  },
  clearBtn: {
    padding: 4,
  },
  clearText: {
    fontSize: 13,
    color: '#999',
    fontWeight: '700',
  },
  resultHint: {
    marginTop: 6,
    fontSize: 11,
    color: ACCENT,
    paddingHorizontal: 2,
  },
});

export default SearchBar;