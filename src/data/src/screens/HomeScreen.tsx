// src/screens/HomeScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, Alert, StyleSheet } from 'react-native';
import { menuItems, removeMenuItemById, MenuItem } from '../data/MenuData';
import { useIsFocused, useNavigation } from '@react-navigation/native';

type Averages = Record<string, number>;

function calculateAverageByCourse(): Averages {
  // Use a for loop (requirement)
  const totals: Record<string, number> = {};
  const counts: Record<string, number> = {};
  for (let i = 0; i < menuItems.length; i++) {
    const it = menuItems[i];
    if (!totals[it.course]) {
      totals[it.course] = 0;
      counts[it.course] = 0;
    }
    totals[it.course] += it.price;
    counts[it.course] += 1;
  }

  // Use a for-in loop (requirement)
  const averages: Averages = {};
  for (const course in totals) {
    averages[course] = totals[course] / counts[course];
  }
  return averages;
}

export default function HomeScreen() {
  const [items, setItems] = useState<MenuItem[]>([...menuItems]);
  const [averages, setAverages] = useState<Averages>({});
  const isFocused = useIsFocused();
  const navigation = useNavigation();

  useEffect(() => {
    // Refresh when screen focused
    setItems([...menuItems]);
    setAverages(calculateAverageByCourse());
  }, [isFocused]);

  function handleRemove(id: string) {
    removeMenuItemById(id);
    setItems([...menuItems]);
    setAverages(calculateAverageByCourse());
  }

  function showConfirmRemove(id: string, name: string) {
    Alert.alert('Remove item', `Remove "${name}" from the menu?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => handleRemove(id) }
    ]);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menu (Home)</Text>

      <View style={styles.averagesContainer}>
        <Text style={styles.subtitle}>Average price by course:</Text>
        {Object.keys(averages).length === 0 ? (
          <Text>No items yet</Text>
        ) : (
          Object.entries(averages).map(([course, avg]) => (
            <Text key={course}>
              {course}: R{avg.toFixed(2)}
            </Text>
          ))
        )}
      </View>

      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <View>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text>
                {item.course} — R{item.price.toFixed(2)}
              </Text>
            </View>
            <Button title="Remove" onPress={() => showConfirmRemove(item.id, item.name)} />
          </View>
        )}
      />

      <View style={styles.footer}>
        <Button title="Go to Add Items" onPress={() => navigation.navigate('AddItem' as never)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  averagesContainer: { marginBottom: 12 },
  subtitle: { fontWeight: '600' },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#eee' },
  itemName: { fontSize: 16, fontWeight: '500' },
  footer: { marginTop: 12 }
});
