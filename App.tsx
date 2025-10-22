import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, FlatList, TouchableOpacity, TextInput, StyleSheet } from 'react-native';

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
};

const Stack = createNativeStackNavigator();

const initialMenu: MenuItem[] = [
  { id: '1', name: 'Spaghetti Carbonara', description: 'Creamy pasta with bacon.', price: 85 },
  { id: '2', name: 'Grilled Chicken', description: 'Served with veggies and rice.', price: 100 },
  { id: '3', name: 'Chocolate Cake', description: 'Rich and moist dessert.', price: 45 },
];

const HomeScreen = ({ navigation }: any) => {
  const [menu, setMenu] = useState<MenuItem[]>(initialMenu);
  const [search, setSearch] = useState('');

  const filteredMenu = menu.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🍴 Chef’s Menu</Text>
      <TextInput
        style={styles.input}
        placeholder="Search menu..."
        value={search}
        onChangeText={setSearch}
      />
      <FlatList
        data={filteredMenu}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Details', { item })}
          >
            <Text style={styles.title}>{item.name}</Text>
            <Text>{item.description}</Text>
            <Text style={styles.price}>R{item.price}</Text>
          </TouchableOpacity>
        )}
      />
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddItem', { menu, setMenu })}
      >
        <Text style={styles.addText}>+ Add New Dish</Text>
      </TouchableOpacity>
    </View>
  );
};

const DetailsScreen = ({ route }: any) => {
  const { item } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.header}>{item.name}</Text>
      <Text style={styles.details}>{item.description}</Text>
      <Text style={styles.price}>Price: R{item.price}</Text>
    </View>
  );
};

const AddItemScreen = ({ route, navigation }: any) => {
  const { menu, setMenu } = route.params;
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [price, setPrice] = useState('');

  const handleAdd = () => {
    if (!name || !desc || !price) return;
    const newItem = {
      id: (menu.length + 1).toString(),
      name,
      description: desc,
      price: parseFloat(price),
    };
    setMenu([...menu, newItem]);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>➕ Add Menu Item</Text>
      <TextInput style={styles.input} placeholder="Dish Name" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Description" value={desc} onChangeText={setDesc} />
      <TextInput
        style={styles.input}
        placeholder="Price (R)"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />
      <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
        <Text style={styles.addText}>Add Dish</Text>
      </TouchableOpacity>
    </View>
  );
};

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
        <Stack.Screen name="AddItem" component={AddItemScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  card: { backgroundColor: '#f9f9f9', padding: 15, borderRadius: 10, marginBottom: 10 },
  title: { fontSize: 18, fontWeight: 'bold' },
  price: { fontSize: 16, color: 'green', marginTop: 5 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, padding: 10, marginBottom: 10 },
  addButton: { backgroundColor: '#4CAF50', padding: 15, borderRadius: 10, alignItems: 'center' },
  addText: { color: '#fff', fontWeight: 'bold' },
  details: { fontSize: 16, marginBottom: 10, textAlign: 'center' },
});
