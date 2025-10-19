// src/stores/orders.js
import { defineStore } from 'pinia';
import { ref, watch } from 'vue';

const STORAGE_KEY = 'mendingini_orders';

export const useOrdersStore = defineStore('orders', () => {
  // Baca data dari localStorage saat inisialisasi
  const storedOrders = localStorage.getItem(STORAGE_KEY);
  const orders = ref(storedOrders ? JSON.parse(storedOrders) : []);

  function getCompletedOrders() {
  return orders.value.filter(o => o.status === 'completed');
}

  // State untuk penomoran
  const orderCounter = ref(1);
  const lastOrderMonth = ref(new Date().getMonth());
  const lastOrderYear = ref(new Date().getFullYear());

  // Fungsi untuk generate ID unik
  function generateOrderId(orderType) {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    if (currentMonth !== lastOrderMonth.value || currentYear !== lastOrderYear.value) {
      orderCounter.value = 1;
      lastOrderMonth.value = currentMonth;
      lastOrderYear.value = currentYear;
    }

    const typeCode = orderType === 'dine-in' ? 'DIN' : 'TKW';
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const sequence = String(orderCounter.value).padStart(5, '0');

    orderCounter.value++;
    return `${typeCode}-${day}${month}-${sequence}`;
  }

  function addOrder(orderData) {
    const newOrder = {
      id: generateOrderId(orderData.orderType),
      ...orderData,
      status: 'new',
      createdAt: new Date(),
    };
    orders.value.unshift(newOrder);

     // --- PENANDA 1: APIKAH EVENT DIKIRIM? ---
  console.log('>>> [STORE] addOrder dipanggil. Mengirim event newOrder...', newOrder);
  window.dispatchEvent(new CustomEvent('newOrder', { detail: newOrder }));
  console.log('>>> [STORE] Event newOrder sudah dikirim.');
  
  return newOrder.id;
    // Ini adalah kunci notifikasi real-time
  window.dispatchEvent(new CustomEvent('newOrder', { detail: newOrder }));
    return newOrder.id; // Watcher akan menyimpan ke localStorage
  }

  function updateOrderStatus(orderId, status, paymentDetails = {}) {
    const order = orders.value.find(o => o.id === orderId);
    if (order) {
      order.status = status;
      if (status === 'completed') {
        order.completedAt = new Date();
        order.paymentDetails = paymentDetails;
      }
      if (status === 'cancelled') {
        order.cancellationNote = paymentDetails.note;
      }
    }
    // Watcher akan menyimpan perubahan ke localStorage
  }

  // ... (fungsi getNewOrders, getInProgressOrders, addItemsToOrder, findOrder tetap sama)
  function getNewOrders() { return orders.value.filter(o => o.status === 'new'); }
  function getInProgressOrders() { return orders.value.filter(o => o.status === 'in-progress'); }
  function addItemsToOrder(orderId, newItems) { /* ... */ }
  function findOrder(orderId) { return orders.value.find(o => o.id === orderId); }

  // Watcher: otomatis simpan ke localStorage setiap kali 'orders' berubah
  watch(orders, (newOrders) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newOrders));
  }, { deep: true });

  return { orders, addOrder, updateOrderStatus, getNewOrders, getInProgressOrders, getCompletedOrders, addItemsToOrder, findOrder };
});