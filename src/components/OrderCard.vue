<template>
  <div class="bg-gray-800 p-6 rounded-lg shadow-md border border-gray-700">
    <div class="flex justify-between items-start mb-4">
      <div>
        <h3 class="text-lg font-semibold text-gray-100">Antrian #{{ order.id }}</h3>
        <p class="text-sm text-gray-400">Pelanggan: {{ order.customerName }}</p>
        <p class="text-sm text-gray-500">Jenis: {{ order.orderType === 'dine-in' ? 'Dine-In' : 'Take-Away' }}</p>
      </div>
      <span :class="['px-2 py-1 text-xs font-semibold rounded-full', statusClass]">
        {{ statusText }}
      </span>
    </div>
    <ul class="mb-4 space-y-1 text-sm">
      <li v-for="item in order.items" :key="item.id" class="flex justify-between text-gray-300">
        <span>{{ item.name }} (x{{ item.quantity }}) <span v-if="item.note" class="text-gray-500">- {{ item.note }}</span></span>
        <span>Rp. {{ (item.price * item.quantity).toLocaleString('id-ID') }}</span>
      </li>
    </ul>
    <div class="border-t border-gray-600 pt-4">
      <div class="flex justify-between font-bold mb-4 text-gray-100">
        <span>Total:</span>
        <span>Rp. {{ order.totalPrice.toLocaleString('id-ID') }}</span>
      </div>
      <div v-if="!isInProgress" class="flex space-x-2">
        <button @click="$emit('process', order.id)" class="flex-grow bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 transition-colors">
          Proses Pesanan
        </button>
      </div>
      <div v-else class="flex space-x-2">
        <button @click="showAddItemModal = true" class="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
          Tambah Item
        </button>
        <button @click="$emit('complete', order.id)" class="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors">
          Selesaikan
        </button>
        <button @click="showCancelModal = true" class="flex-1 bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors">
          Batalkan
        </button>
      </div>
    </div>

    <!-- Modal Tambah Item (TEMA GELAP) -->
    <div v-if="showAddItemModal" class="fixed inset-0 z-50 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen px-4">
        <div class="fixed inset-0 bg-gray-900 bg-opacity-75" @click="showAddItemModal = false"></div>
        <div class="relative bg-gray-800 rounded-lg text-left overflow-hidden shadow-xl max-w-md w-full p-6 border border-gray-600">
          <h3 class="text-lg font-medium text-gray-100 mb-4">Tambah Item</h3>
          <p class="text-sm text-gray-400 mb-4">Fitur ini akan terhubung ke menu untuk menambah item. Saat ini adalah placeholder.</p>
          <div class="flex justify-end space-x-2">
            <button @click="showAddItemModal = false" class="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-500">
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Pembatalan (TEMA GELAP) -->
    <div v-if="showCancelModal" class="fixed inset-0 z-50 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen px-4">
        <div class="fixed inset-0 bg-gray-900 bg-opacity-75" @click="showCancelModal = false"></div>
        <div class="relative bg-gray-800 rounded-lg text-left overflow-hidden shadow-xl max-w-md w-full p-6 border border-gray-600">
          <h3 class="text-lg font-medium text-gray-100 mb-4">Konfirmasi Pembatalan</h3>
          <textarea v-model="cancellationNote" class="w-full border p-2 rounded bg-gray-700 text-gray-100 border-gray-600" rows="3" placeholder="Alasan pembatalan..."></textarea>
          <div class="flex justify-end space-x-2 mt-4">
            <button @click="confirmCancel" class="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700">
              Ya, Batalkan
            </button>
            <button @click="showCancelModal = false" class="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-500">
              Batal
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps(['order', 'isInProgress']);
const emit = defineEmits(['process', 'complete', 'cancel']);

const showAddItemModal = ref(false);
const showCancelModal = ref(false);
const cancellationNote = ref('');

const statusClass = computed(() => {
  switch (props.order.status) {
    case 'new': return 'bg-yellow-100 text-yellow-800';
    case 'in-progress': return 'bg-blue-100 text-blue-800';
    case 'completed': return 'bg-green-100 text-green-800';
    case 'cancelled': return 'bg-red-100 text-red-800';
    default: return '';
  }
});

const statusText = computed(() => {
  switch (props.order.status) {
    case 'new': return 'Baru';
    case 'in-progress': return 'Diproses';
    case 'completed': return 'Selesai';
    case 'cancelled': return 'Dibatalkan';
    default: return '';
  }
});

function confirmCancel() {
  emit('cancel', props.order.id, cancellationNote.value);
  showCancelModal.value = false;
  cancellationNote.value = '';
}
</script>