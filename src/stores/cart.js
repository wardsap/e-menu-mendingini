import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useCartStore = defineStore('cart', () => {
  const items = ref([]);
  const orderType = ref('dine-in'); // 'dine-in' atau 'take-away'
  const customerName = ref('');
  const customerPhone = ref('');

  const totalItems = computed(() => {
    return items.value.reduce((total, item) => total + item.quantity, 0);
  });

  const totalPrice = computed(() => {
    return items.value.reduce((total, item) => total + (item.price * item.quantity), 0);
  });

  function addItem(product, quantity = 1, note = '') {
    const existingItem = items.value.find(item => item.id === product.id && item.note === note);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      items.value.push({ ...product, quantity, note });
    }
  }

  function removeItem(index) {
    items.value.splice(index, 1);
  }

  function clearCart() {
    items.value = [];
    customerName.value = '';
    customerPhone.value = '';
    orderType.value = 'dine-in';
  }

  return { items, orderType, customerName, customerPhone, totalItems, totalPrice, addItem, removeItem, clearCart };
});