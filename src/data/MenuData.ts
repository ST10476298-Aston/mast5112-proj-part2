// src/data/MenuData.ts
// Global menu data (exported so screens can share it)
export type MenuItem = {
  id: string;
  name: string;
  course: 'Starter' | 'Main' | 'Dessert' | 'Drink' | string;
  price: number;
};

export let menuItems: MenuItem[] = [
  // example starting items (you can remove)
  { id: '1', name: 'Tomato Soup', course: 'Starter', price: 28 },
  { id: '2', name: 'Spaghetti', course: 'Main', price: 65 },
  { id: '3', name: 'Cheesecake', course: 'Dessert', price: 40 }
];

// Utility functions operating on the global array

export function addMenuItem(item: Omit<MenuItem, 'id'>) {
  const newItem: MenuItem = {
    id: Date.now().toString(),
    ...item
  };
  menuItems.push(newItem);
  return newItem;
}

export function removeMenuItemById(id: string) {
  const idx = menuItems.findIndex(i => i.id === id);
  if (idx >= 0) menuItems.splice(idx, 1);
}
