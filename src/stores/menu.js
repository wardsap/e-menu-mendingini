// src/stores/menu.js
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useMenuStore = defineStore('menu', () => {
  const menuItems = ref([
    // Makanan
    { id: 1, name: 'Nasi Goreng Spesial', category: 'food', price: 35000, image: 'https://via.placeholder.com/150x150.png?text=Nasi+Goreng' },
    { id: 2, name: 'Mie Ayam Bakso', category: 'food', price: 30000, image: 'https://via.placeholder.com/150x150.png?text=Mie+Ayam' },
    { id: 3, name: 'Ayam Penyet', category: 'food', price: 40000, image: 'https://via.placeholder.com/150x150.png?text=Ayam+Penyet' },
    // Minuman
    { id: 4, name: 'Es Teh Manis', category: 'drink', price: 8000, image: 'https://via.placeholder.com/150x150.png?text=Es+Teh' },
    { id: 5, name: 'Jus Alpukat', category: 'drink', price: 15000, image: 'https://via.placeholder.com/150x150.png?text=Jus+Alpukat' },
    { id: 6, name: 'Kopi Hitam', category: 'drink', price: 10000, image: 'https://via.placeholder.com/150x150.png?text=Kopi' },
  ]);

  function getFoodItems() {
    return menuItems.value.filter(item => item.category === 'food');
  }

  function getDrinkItems() {
    return menuItems.value.filter(item => item.category === 'drink');
  }

  return { menuItems, getFoodItems, getDrinkItems };
});