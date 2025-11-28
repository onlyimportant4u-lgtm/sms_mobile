import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StaffScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Staff Management</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

