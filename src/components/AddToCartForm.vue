<template>
  <div class="mt-4 space-y-2">
    <input
      type="text"
      v-model="note"
      placeholder="Catatan (contoh: tidak pakai sambal)"
      class="w-full px-2 py-1 text-xs bg-gray-700 border border-gray-600 rounded text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary-500"
    >
    <div class="flex items-center space-x-2">
      <button @click="decrement" :disabled="quantity <= 1" class="bg-gray-600 text-gray-200 p-1 rounded hover:bg-gray-500 disabled:opacity-50 disabled:cursor-not-allowed">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path></svg>
      </button>
      <span class="font-semibold w-8 text-center text-gray-100">{{ quantity }}</span>
      <button @click="increment" class="bg-gray-600 text-gray-200 p-1 rounded hover:bg-gray-500">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
      </button>
      <button @click="handleAddToCart" class="flex-grow bg-primary-600 text-white py-1 px-3 rounded-md text-sm font-medium hover:bg-primary-700 transition-colors">
        Tambah
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useCartStore } from '../stores/cart';

// Menerima data item (produk) dari komponen induk (CustomerView)
const props = defineProps(['item']);
const cartStore = useCartStore();

// State lokal untuk form ini saja
const quantity = ref(1);
const note = ref('');

// Fungsi untuk menambah jumlah
function increment() {
  quantity.value++;
}

// Fungsi untuk mengurangi jumlah, tidak kurang dari 1
function decrement() {
  if (quantity.value > 1) {
    quantity.value--;
  }
}

// Fungsi utama untuk menambahkan item ke keranjang
function handleAddToCart() {
  // Panggil fungsi dari cartStore untuk menambah item
  cartStore.addItem(props.item, quantity.value, note.value);
  
  // --- INI ADALAH KUNCI PERBAIKAN ---
  // Setelah berhasil menambahkan, reset form ke kondisi awal
  // sehingga siap untuk input item berikutnya
  quantity.value = 1;
  note.value = '';
}
</script>