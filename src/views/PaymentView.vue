<template>
  <main class="flex flex-col min-h-screen bg-gray-900">
    <TheHeader />
    <div class="flex-grow container mx-auto px-4 py-8 max-w-2xl">
      <div v-if="order" class="bg-gray-800 p-6 rounded-lg shadow-md border border-gray-700">
        <h1 class="text-2xl font-bold mb-4 text-gray-100">Pembayaran untuk Pesanan #{{ order.id }}</h1>
        
        <div class="mb-6">
          <h2 class="text-lg font-semibold mb-2 text-gray-100">Detail Pesanan</h2>
          <p class="text-gray-300">Pelanggan: {{ order.customerName }} ({{ order.customerPhone || 'Tidak ada' }})</p>
          <p class="text-gray-300">Total: <span class="font-bold text-lg text-white">Rp. {{ order.totalPrice.toLocaleString('id-ID') }}</span></p>
        </div>

        <div class="mb-6">
          <h2 class="text-lg font-semibold mb-2 text-gray-100">Pilih Metode Pembayaran</h2>
          <div class="space-y-2">
            <label class="flex items-center p-3 border border-gray-600 rounded-lg cursor-pointer bg-gray-700 hover:bg-gray-600 transition-colors">
              <input type="radio" v-model="paymentMethod" value="cash" class="mr-3">
              <span class="text-gray-300">Tunai (Cash)</span>
            </label>
            <label class="flex items-center p-3 border border-gray-600 rounded-lg cursor-pointer bg-gray-700 hover:bg-gray-600 transition-colors">
              <input type="radio" v-model="paymentMethod" value="qris" class="mr-3">
              <span class="text-gray-300">QRIS (Gopay, OVO, Dana, dll)</span>
            </label>
            <label class="flex items-center p-3 border border-gray-600 rounded-lg cursor-pointer bg-gray-700 hover:bg-gray-600 transition-colors">
              <input type="radio" v-model="paymentMethod" value="debit" class="mr-3">
              <span class="text-gray-300">Kartu Debit/Kredit</span>
            </label>
          </div>
        </div>

        <!-- FORM PEMBAYARAN TUNAI -->
        <div v-if="paymentMethod === 'cash'" class="mb-6 p-4 bg-gray-700 rounded-lg border border-gray-600">
          <h3 class="text-md font-semibold mb-3 text-gray-100">Detail Pembayaran Tunai</h3>
          <div class="space-y-3">
            <div>
              <label for="cash-received" class="block text-sm font-medium text-gray-300">Nominal Diterima</label>
              <input 
                type="tel" 
                id="cash-received" 
                v-model.number="cashReceived" 
                placeholder="0" 
                class="mt-1 block w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              >
            </div>
            <div v-if="change > 0" class="text-right">
              <p class="text-lg font-semibold text-green-400">Kembalian: Rp. {{ change.toLocaleString('id-ID') }}</p>
            </div>
            <div v-else-if="cashReceived > 0 && change < 0" class="text-right">
              <p class="text-sm font-semibold text-red-400">Uang kurang: Rp. {{ Math.abs(change).toLocaleString('id-ID') }}</p>
            </div>
          </div>
        </div>

        <button @click="confirmPayment" :disabled="!isPaymentValid" class="w-full bg-green-600 text-white py-3 rounded-md font-semibold hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed">
          Konfirmasi Pembayaran
        </button>
      </div>
    </div>

    <PrintReceiptModal :show="showPrintModal" :order="orderToPrint" @close="handleClosePrintModal" />
    <TheFooter />
  </main>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useOrdersStore } from '../stores/orders';
import { useAuthStore } from '../stores/auth';
import TheHeader from '../components/TheHeader.vue';
import TheFooter from '../components/TheFooter.vue';
import PrintReceiptModal from '../components/PrintReceiptModal.vue';

const route = useRoute();
const router = useRouter();
const ordersStore = useOrdersStore();
const authStore = useAuthStore();

const order = ref(null);
const paymentMethod = ref('');
const cashReceived = ref(0);
const cashierName = computed(() => authStore.user?.name || 'Kasir');

// State untuk modal cetak
const showPrintModal = ref(false);
const orderToPrint = ref(null);

// Computed untuk validasi dan kalkulasi
const change = computed(() => cashReceived.value - order.value?.totalPrice || 0);
const isPaymentValid = computed(() => {
  if (!paymentMethod.value) return false;
  if (paymentMethod.value === 'cash') {
    return cashReceived.value >= order.value?.totalPrice;
  }
  return true;
});

// --- PERBAIKAN 1: ONMOUNTED ---
onMounted(() => {
  const orderId = route.params.orderId;
  order.value = ordersStore.findOrder(orderId);
  if (!order.value) {
    // Redirect ke dashboard yang sesuai jika order tidak ditemukan
    const userRole = authStore.user?.role;
    if (userRole === 'manager') {
      router.push('/manager');
    } else {
      router.push('/cashier');
    }
  }
});

function confirmPayment() {
  if (!isPaymentValid.value) return;
  const paymentDetails = { method: paymentMethod.value, cashier: cashierName.value };
  if (paymentMethod.value === 'cash') {
    paymentDetails.cashReceived = cashReceived.value;
    paymentDetails.change = change.value;
  }
  ordersStore.updateOrderStatus(order.value.id, 'completed', paymentDetails);
  orderToPrint.value = ordersStore.findOrder(order.value.id);
  showPrintModal.value = true;
  alert(`Pembayaran dengan metode ${paymentMethod.value} untuk pesanan #${order.value.id} telah dikonfirmasi.`);
}

// --- PERBAIKAN 2: HANDLE CLOSE PRINT MODAL ---
function handleClosePrintModal() {
  showPrintModal.value = false;
  orderToPrint.value = null;
  
  // Redirect ke dashboard yang sesuai setelah modal ditutup
  const userRole = authStore.user?.role;
  if (userRole === 'manager') {
    router.push('/manager');
  } else {
    router.push('/cashier');
  }
}
</script>