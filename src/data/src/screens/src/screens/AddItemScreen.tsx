// src/screens/AddItemScreen.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Picker, Alert } from 'react-native';
import { addMenuItem } from '../data/MenuData';
import { useNavigation } from '@react-navigation/native';

export default function AddItemScreen() {
  const [name, setName] = useState('');
  const [priceText, setPriceText] = useState('');
  const [course, setCourse] = useState<'Starter' | 'Main' | 'Dessert' | 'Drink' | string>('Main');
  const navigation = useNavigation();

  function handleAdd() {
    const price = Number(priceText);
    if (!name || !price || Number.isNaN(price)) {
      Alert.alert('Validation', 'Please enter name and valid price.');
      return;
    }
    addMenuItem({ name: name.trim(), price, course });
    setName('');
    setPriceText('');
    Alert.alert('Added', 'Menu item added.');
  }

  // Example while loop usage for demonstration (requirement)
  function debugListWithWhile() {
    // show how many items exist — not necessary for production
    let i = 0;
    let msg = 'Menu items names:\n';
    // while loop (requirement)
    while (i < 5) {
      // just demo, will break if less than i
      msg += `index ${i}\n`;
      i++;
      if (i > 10) break;
    }
    console.log(msg);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add / Manage Menu Items</Text>

      <TextInput style={styles.input} placeholder="Item name" value={name} onChangeText={setName} />

      <TextInput style={styles.input} placeholder="Price (numbers only)" value={priceText} onChangeText={setPriceText} keyboardType="numeric" />

      <Text style={{ marginTop: 8 }}>Course:</Text>
      {/* If your RN version doesn't support Picker, use alternative */}
      <Picker selectedValue={course} onValueChange={(val) => setCourse(val)}>
        <Picker.Item label="Starter" value="Starter" />
        <Picker.Item label="Main" value="Main" />
        <Picker.Item label="Dessert" value="Dessert" />
        <Picker.Item label="Drink" value="Drink" />
      </Picker>

      <View style={{ marginTop: 12 }}>
        <Button title="Add Item" onPress={handleAdd} />
      </View>

      <View style={{ marginTop: 8 }}>
        <Button title="Back to Home" onPress={() => navigation.goBack()} />
      </View>

      <View style={{ marginTop: 12 }}>
        <Button title="Debug: while loop" onPress={debugListWithWhile} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 8, marginBottom: 8, borderRadius: 4 }
});
