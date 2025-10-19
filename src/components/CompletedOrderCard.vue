<!-- src/components/CompletedOrderCard.vue -->
<template>
  <div class="bg-gray-800 p-6 rounded-lg shadow-md border-l-4 border-green-500">
    <div class="flex justify-between items-start mb-4">
      <div>
        <h3 class="text-lg font-semibold text-gray-100">Antrian #{{ order.id }}</h3>
        <p class="text-sm text-gray-400">Pelanggan: {{ order.customerName }}</p>
        <p class="text-sm text-gray-500">Selesai pada: {{ formatDateTime(order.completedAt) }}</p>
      </div>
      <span class="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
        Selesai
      </span>
    </div>
    <div class="flex justify-between font-bold mb-4">
      <span>Total:</span>
      <span>Rp. {{ order.totalPrice.toLocaleString('id-ID') }}</span>
    </div>
    <button @click="$emit('print', order.id)" class="w-full bg-gray-700 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition-colors flex items-center justify-center space-x-2">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
      </svg>
      <span>Cetak Nota</span>
    </button>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

defineProps(['order']);
defineEmits(['print']);

function formatDateTime(date) {
  if (!date) return '';
  return new Date(date).toLocaleString('id-ID', {
    dateStyle: 'long',
    timeStyle: 'short',
  });
}
</script>