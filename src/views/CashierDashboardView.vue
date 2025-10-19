<template>
  <main class="flex flex-col min-h-screen bg-gray-900">
    <TheHeader />
    <div class="flex-grow container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold mb-6 text-gray-100">Dashboard Kasir</h1>

      <!-- Tab Navigasi -->
      <div class="border-b border-gray-700 mb-6">
        <nav class="-mb-px flex space-x-8">
          <button @click="activeTab = 'new'" :class="['py-2 px-1 border-b-2 font-medium text-sm', activeTab === 'new' ? 'border-primary-500 text-white' : 'border-transparent text-gray-300 hover:text-gray-100 hover:border-gray-300']">
            Pesanan Baru ({{ newOrders.length }})
          </button>
          <button @click="activeTab = 'in-progress'" :class="['py-2 px-1 border-b-2 font-medium text-sm', activeTab === 'in-progress' ? 'border-primary-500 text-white' : 'border-transparent text-gray-300 hover:text-gray-100 hover:border-gray-300']">
            Diproses ({{ inProgressOrders.length }})
          </button>
          <button @click="activeTab = 'completed'" :class="['py-2 px-1 border-b-2 font-medium text-sm', activeTab === 'completed' ? 'border-primary-500 text-white' : 'border-transparent text-gray-300 hover:text-gray-100 hover:border-gray-300']">
            Selesai ({{ completedOrders.length }})
          </button>
        </nav>
      </div>

      <!-- Konten Tab -->
      <div v-if="activeTab === 'new'">
        <div v-if="newOrders.length === 0" class="text-center py-12 bg-gray-800 rounded-lg shadow border border-gray-700">
          <p class="text-gray-400">Tidak ada pesanan baru.</p>
        </div>
        <div v-else class="space-y-4">
          <!-- PERHATIKAN: EMITNYA ADALAH 'handleOpenProcessModal' -->
          <OrderCard v-for="order in newOrders" :key="order.id" :order="order" @process="handleOpenProcessModal" />
        </div>
      </div>

      <div v-if="activeTab === 'in-progress'">
        <div v-if="inProgressOrders.length === 0" class="text-center py-12 bg-gray-800 rounded-lg shadow border border-gray-700">
          <p class="text-gray-400">Tidak ada pesanan yang sedang diproses.</p>
        </div>
        <div v-else class="space-y-4">
          <OrderCard v-for="order in inProgressOrders" :key="order.id" :order="order" :is-in-progress="true" @complete="handleCompleteOrder" @cancel="handleCancelOrder" />
        </div>
      </div>

      <div v-if="activeTab === 'completed'">
        <div v-if="completedOrders.length === 0" class="text-center py-12 bg-gray-800 rounded-lg shadow border border-gray-700">
          <p class="text-gray-400">Belum ada pesanan yang selesai.</p>
        </div>
        <div v-else class="space-y-4">
          <CompletedOrderCard v-for="order in completedOrders" :key="order.id" :order="order" @print="handlePrintOrder" />
        </div>
      </div>
    </div>

    <!-- MODAL-MODAL -->
    <NotificationModal :show="showModal" :message="notificationMessage" @close="handleCloseModal" />
    <PrintReceiptModal :show="showPrintModal" :order="orderToPrint" @close="handleClosePrintModal" />
    <ProcessOrderModal :show="showProcessModal" :order="orderToProcess" @close="handleCloseProcessModal" @proceed-payment="handleProceedToPayment" @cancel-order="handleCancelOrderFromModal" />
    
    <TheFooter />
  </main>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useOrdersStore } from '../stores/orders';
import { useAuthStore } from '../stores/auth';
import TheHeader from '../components/TheHeader.vue';
import TheFooter from '../components/TheFooter.vue';
import OrderCard from '../components/OrderCard.vue';
import CompletedOrderCard from '../components/CompletedOrderCard.vue';
import NotificationModal from '../components/NotificationModal.vue';
import PrintReceiptModal from '../components/PrintReceiptModal.vue';
import ProcessOrderModal from '../components/ProcessOrderModal.vue';

const router = useRouter();
const ordersStore = useOrdersStore();
const authStore = useAuthStore();
const activeTab = ref('new');

// State untuk modal
const showModal = ref(false);
const notificationMessage = ref('');
const showPrintModal = ref(false);
const orderToPrint = ref(null);
const showProcessModal = ref(false);
const orderToProcess = ref(null);

const newOrders = computed(() => ordersStore.getNewOrders());
const inProgressOrders = computed(() => ordersStore.getInProgressOrders());
// --- PERBAIKAN: VERSI LEBIH KUAT UNTUK MENJAGA REAKTIVITAS ---
const completedOrders = computed({
  get() {
    console.log(`[DASHBOARD] completedOrders: Menghitung ulang...`); // Untuk debugging
    return ordersStore.orders.filter(o => o.status === 'completed');
  },
  set(value) {
    // Ini opsional, tapi sangat membantu untuk debugging
    console.log(`[DASHBOARD] completedOrders: Dipaksa untuk di-set ke:`, value);
  }
});

// --- FUNGSI NOTIFIKASI REAL-TIME (MENGGUNAKAN STORAGE EVENT) ---
const playNotificationSound = () => {
  const audio = new Audio('/notification-sound.mp3');
  audio.play().catch(error => console.error("Error playing sound:", error));
};

const handleStorageChange = (event) => {
  if (event.key === 'mendingini_orders') {
    console.log('>>> [DASHBOARD] Perubahan localStorage terdeteksi!');
    const latestOrders = ordersStore.getNewOrders();
    if (latestOrders.length > 0) {
      const latestOrder = latestOrders[0];
      console.log('>>> [DASHBOARD] Pesanan baru ditemukan:', latestOrder.id);
      notificationMessage.value = `Pesanan baru dengan nomor antrian #${latestOrder.id} dari ${latestOrder.customerName}.`;
      showModal.value = true;
      playNotificationSound();
      activeTab.value = 'new';
    }
  }
};

onMounted(() => {
  window.addEventListener('storage', handleStorageChange);
  console.log('>>> [DASHBOARD] Listener storage telah dipasang.');
});

onUnmounted(() => {
  window.removeEventListener('storage', handleStorageChange);
  console.log('>>> [DASHBOARD] Listener storage telah dilepas.');
});

// --- FUNGSI UNTUK MENUTUP MODAL ---
function handleCloseModal() { showModal.value = false; }
function handleClosePrintModal() { showPrintModal.value = false; orderToPrint.value = null; }

// --- FUNGSI UNTUK ALUR PROSES PESANAN (INI YANG HILANG, SEKARANG DIKEMBALIKAN) ---
function handleOpenProcessModal(orderId) {
  orderToProcess.value = ordersStore.findOrder(orderId);
  showProcessModal.value = true;
}

function handleCloseProcessModal() {
  showProcessModal.value = false;
  orderToProcess.value = null;
}

function handleProceedToPayment(orderId, cashierNote) {
  if (cashierNote) {
    const order = ordersStore.findOrder(orderId);
    if(order) {
      order.cashierNote = cashierNote;
    }
  }
  ordersStore.updateOrderStatus(orderId, 'in-progress');
  handleCloseProcessModal();
  router.push(`/payment/${orderId}`);
}

function handleCancelOrderFromModal(orderId, reason) {
  ordersStore.updateOrderStatus(orderId, 'cancelled', { note: reason });
  handleCloseProcessModal();
}

// --- FUNGSI LAINNYA ---
function handleCompleteOrder(orderId) { 
  ordersStore.updateOrderStatus(orderId, 'completed'); 
}

function handleCancelOrder(orderId, note) { 
  ordersStore.updateOrderStatus(orderId, 'cancelled', note); 
}

function handlePrintOrder(orderId) {
  orderToPrint.value = ordersStore.findOrder(orderId);
  showPrintModal.value = true;
}


</script>