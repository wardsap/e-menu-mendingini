<template>
  <Transition name="modal">
    <div v-if="show" class="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" @click="$emit('close')"></div>
        <div class="inline-block align-bottom bg-gray-800 rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full border border-gray-600">
          <div class="bg-gray-800 px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div class="sm:flex sm:items-start">
              <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                <h3 class="text-lg leading-6 font-medium text-gray-100" id="modal-title">
                  Konfirmasi Pesanan #{{ order.id }}
                </h3>
                <div class="mt-2">
                  <p class="text-sm text-gray-300">
                    Pastikan detail pesanan sudah sesuai sebelum melanjutkan.
                  </p>
                </div>
                
                <!-- Detail Pesanan -->
                <div class="mt-4 bg-gray-700 p-4 rounded-md">
                  <p class="text-sm text-gray-300"><strong>Pelanggan:</strong> {{ order.customerName }} ({{ order.customerPhone }})</p>
                  <p class="text-sm text-gray-300"><strong>Jenis:</strong> {{ order.orderType === 'dine-in' ? 'Dine-In' : 'Take-Away' }}</p>
                  <hr class="my-2 border-gray-600">
                  <ul class="text-sm text-gray-300">
                    <li v-for="item in order.items" :key="item.id">- {{ item.name }} (x{{ item.quantity }}) <span v-if="item.note" class="text-gray-500">({{ item.note }})</span></li>
                  </ul>
                  <hr class="my-2 border-gray-600">
                  <p class="text-sm font-bold text-gray-100"><strong>Total:</strong> Rp. {{ order.totalPrice.toLocaleString('id-ID') }}</p>
                </div>

                <!-- Form Catatan Tambahan -->
                <div class="mt-4">
                  <label for="cashier-note" class="block text-sm font-medium text-gray-300">Catatan Tambahan (Opsional)</label>
                  <textarea v-model="cashierNote" id="cashier-note" rows="2" class="mt-1 block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500" placeholder="Contoh: Meja 7, pesan extra pedas"></textarea>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-gray-700 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button @click="handleProceedPayment" type="button" class="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-primary-600 text-base font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 sm:ml-3 sm:w-auto sm:text-sm">
              Lanjutkan Pembayaran
            </button>
            <button @click="handleCancelOrder" type="button" class="mt-3 w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
              Batalkan Pesanan
            </button>
            <button @click="$emit('close')" type="button" class="mt-3 w-full inline-flex justify-center rounded-md border border-gray-600 shadow-sm px-4 py-2 bg-gray-600 text-base font-medium text-gray-300 hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps(['show', 'order']);
const emit = defineEmits(['close', 'proceed-payment', 'cancel-order']);

const cashierNote = ref('');

function handleProceedPayment() {
  emit('proceed-payment', props.order.id, cashierNote.value);
  cashierNote.value = ''; // Reset note
}

function handleCancelOrder() {
  const reason = prompt('Alasan pembatalan pesanan:');
  if (reason) {
    emit('cancel-order', props.order.id, reason);
  }
}
</script>

<style scoped>
.modal-enter-active, .modal-leave-active { transition: opacity 0.3s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
</style>