<template>
  <main class="flex flex-col min-h-screen bg-gray-900">
    <TheHeader />
    <div class="flex-grow container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold mb-6 text-gray-100">Dashboard Manager</h1>

      <!-- Tab Navigasi (STRUKTUR BARU) -->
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
          <button @click="activeTab = 'analytics'" :class="['py-2 px-1 border-b-2 font-medium text-sm', activeTab === 'analytics' ? 'border-primary-500 text-white' : 'border-transparent text-gray-300 hover:text-gray-100 hover:border-gray-300']">
            Analitik Penjualan
          </button>
          <button @click="activeTab = 'users'" :class="['py-2 px-1 border-b-2 font-medium text-sm', activeTab === 'users' ? 'border-primary-500 text-white' : 'border-transparent text-gray-300 hover:text-gray-100 hover:border-gray-300']">
            Manajemen User
          </button>
        </nav>
      </div>

      <!-- Konten Tab Pesanan Baru -->
      <div v-if="activeTab === 'new'">
        <div v-if="newOrders.length === 0" class="text-center py-12 bg-gray-800 rounded-lg shadow border border-gray-700">
          <p class="text-gray-400">Tidak ada pesanan baru.</p>
        </div>
        <div v-else class="space-y-4">
          <OrderCard v-for="order in newOrders" :key="order.id" :order="order" @process="handleOpenProcessModal" />
        </div>
      </div>

      <!-- Konten Tab Diproses -->
      <div v-if="activeTab === 'in-progress'">
        <div v-if="inProgressOrders.length === 0" class="text-8 text-center py-12 bg-gray-800 rounded-lg shadow border border-gray-700">
          <p class="text-gray-400">Tidak ada pesanan yang sedang diproses.</p>
        </div>
        <div v-else class="space-y-4">
          <OrderCard v-for="order in inProgressOrders" :key="order.id" :order="order" :is-in-progress="true" @complete="handleCompleteOrder" @cancel="handleCancelOrder" />
        </div>
      </div>

      <!-- Konten Tab Selesai -->
      <div v-if="activeTab === 'completed'">
        <div v-if="completedOrders.length === 0" class="text-center py-12 bg-gray-800 rounded-lg shadow border border-gray-700">
          <p class="text-gray-400">Belum ada pesanan yang selesai.</p>
        </div>
        <div v-else class="space-y-4">
          <CompletedOrderCard v-for="order in completedOrders" :key="order.id" :order="order" @print="handlePrintOrder" />
        </div>
      </div>

      <!-- Konten Tab Analitik (DENGAN TABEL YANG DIPERBAIKI) -->
      <div v-if="activeTab === 'analytics'">
        <!-- Kartu KPI dan Kontrol -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div class="bg-gray-800 p-4 rounded-lg shadow border border-gray-700">
            <p class="text-sm font-medium text-gray-400">Total Pesanan</p>
            <p class="text-2xl font-bold text-gray-100">{{ analytics.totalOrders }}</p>
          </div>
          <div class="bg-gray-800 p-4 rounded-lg shadow border border-gray-700">
            <p class="text-sm font-medium text-gray-400">Total Pendapatan</p>
            <p class="text-2xl font-bold text-green-400">Rp. {{ analytics.totalRevenue.toLocaleString('id-ID') }}</p>
          </div>
          <div class="bg-gray-800 p-4 rounded-lg shadow border border-gray-700">
            <p class="text-sm font-medium text-gray-400">Rata-rata/Pesanan</p>
            <p class="text-2xl font-bold text-blue-400">Rp. {{ analytics.averageOrderValue.toLocaleString('id-ID') }}</p>
          </div>
          <div class="bg-gray-800 p-4 rounded-lg shadow border border-gray-700">
            <p class="text-sm font-medium text-gray-400">Pelanggan Terbaik</p>
            <p class="text-lg font-bold text-purple-400">{{ analytics.topCustomer?.name || '-' }}</p>
          </div>
        </div>

        <!-- Kontrol Analitik -->
        <div class="bg-gray-800 p-4 rounded-lg shadow border border-gray-700 mb-6">
          <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div class="flex flex-col sm:flex-row sm:items-center gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-300">Dari Tanggal</label>
                <input type="date" v-model="dateRange.start" @change="updateAnalytics" class="mt-1 block bg-gray-700 border border-gray-600 text-gray-100 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-primary-500">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300">Hingga Tanggal</label>
                <input type="date" v-model="dateRange.end" @change="updateAnalytics" class="mt-1 block bg-gray-700 border border-gray-600 text-gray-100 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-primary-500">
              </div>
            </div>
            <div class="flex gap-2">
              <button @click="exportToCSV" class="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 text-sm font-medium flex items-center">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                Export CSV
              </button>
            </div>
          </div>
        </div>

        <!-- Grid Grafik dan Tabel (DENGAN TABEL YANG DIPERBAIKI) -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div class="bg-gray-800 p-6 rounded-lg shadow border border-gray-700">
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-md font-medium text-gray-300">Grafik Pendapatan</h3>
              <select v-model="revenueChartType" class="bg-gray-700 border border-gray-600 text-gray-100 rounded-md px-2 py-1 text-xs">
                <option value="bar">Bar</option>
                <option value="line">Line</option>
              </select>
            </div>
            <div class="h-64">
              <RevenueChart :chartData="revenueChartData" :chartType="revenueChartType" />
            </div>
          </div>
          <div class="bg-gray-800 p-6 rounded-lg shadow border border-gray-700">
            <h3 class="text-md font-medium text-gray-300 mb-4">Metode Pembayaran</h3>
            <div class="h-64">
              <PaymentMethodChart :chartData="paymentMethodChartData" />
            </div>
          </div>
        </div>

        <!-- Tabel Produk Terlaris dan Pelanggan (DENGAN TABEL YANG DIPERBAIKI) -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="bg-gray-800 p-6 rounded-lg shadow border border-gray-700">
            <h3 class="text-md font-medium text-gray-300 mb-4">Produk Terlaris</h3>
            <div class="overflow-x-auto">
              <table class="min-w-full text-sm text-gray-300">
                <thead class="bg-gray-700">
                  <tr>
                    <th class="text-left py-3 px-4 font-medium text-gray-300">Produk</th>
                    <th class="text-right py-3 px-4 font-medium text-gray-300">Total Terjual</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-600">
                  <tr v-for="(item, index) in analytics.bestSellers" :key="item.name" class="hover:bg-gray-700">
                    <td class="py-3 px-4 whitespace-nowrap">
                      <div class="flex items-center">
                        <span class="text-gray-300">{{ index + 1 }}.</span>
                        <span class="ml-2 text-gray-200">{{ item.name }}</span>
                      </div>
                    </td>
                    <td class="py-3 px-4 whitespace-nowrap text-right font-semibold text-gray-100">{{ item.totalSold }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="bg-gray-800 p-6 rounded-lg shadow border border-gray-700">
            <h3 class="text-md font-medium text-gray-300 mb-4">Pelanggan Teratas</h3>
            <div class="overflow-x-auto">
              <table class="min-w-full text-sm text-gray-300">
                <thead class="bg-gray-700">
                  <tr>
                    <th class="text-left py-3 px-4 font-medium text-gray-300">Pelanggan</th>
                    <th class="text-right py-3 px-4 font-medium text-gray-300">Total Belanja</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-600">
                  <tr v-for="(customer, index) in analytics.topCustomers" :key="customer.name" class="hover:bg-gray-700">
                    <td class="py-3 px-4 whitespace-nowrap">
                      <div class="flex items-center">
                        <span class="text-gray-300">{{ index + 1 }}.</span>
                        <span class="ml-2 text-gray-200">{{ customer.name }}</span>
                      </div>
                    </td>
                    <td class="py-3 px-4 whitespace-nowrap text-right font-semibold text-gray-100">Rp. {{ customer.totalSpent.toLocaleString('id-ID') }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <!-- Konten Tab Manajemen User -->
      <div v-if="activeTab === 'users'">
        <UserManagement />
      </div>
    </div>

    <!-- Modal lainnya -->
    <NotificationModal :show="showModal" :message="notificationMessage" @close="handleCloseModal" />
    <PrintReceiptModal :show="showPrintModal" :order="orderToPrint" @close="handleClosePrintModal" />
    <ProcessOrderModal :show="showProcessModal" :key="orderToProcess?.id" :order="orderToProcess" @close="handleCloseProcessModal" @proceed-payment="handleProceedToPayment" @cancel-order="handleCancelOrderFromModal" />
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
import UserManagement from '../components/UserManagement.vue';
import RevenueChart from './RevenueChart.vue';
import PaymentMethodChart from './PaymentMethodChart.vue';

const router = useRouter();
const ordersStore = useOrdersStore();
const authStore = useAuthStore();
const activeTab = ref('new'); // Default ke 'new' untuk Manager

// State untuk modal
const showModal = ref(false);
const notificationMessage = ref('');
const showPrintModal = ref(false);
const orderToPrint = ref(null);
const showProcessModal = ref(null);
const orderToProcess = ref(null);

// --- COMPUTED PROPERTIES UNTUK SETIAP TAB ---
const newOrders = computed(() => ordersStore.orders.filter(o => o.status === 'new'));
const inProgressOrders = computed(() => ordersStore.orders.filter(o => o.status === 'in-progress'));
const completedOrders = computed(() => ordersStore.orders.filter(o => o.status === 'completed'));

// --- STATE UNTUK ANALITIK ---
const dateRange = ref({ start: '', end: '' });
const revenueChartType = ref('bar');
const revenueChartData = ref({});
const paymentMethodChartData = ref({});

const analytics = computed(() => {
  const orders = completedOrders.value;
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalPrice, 0);
  const totalOrders = orders.length;
  const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  const customerSpending = {};
  orders.forEach(order => {
    if (customerSpending[order.customerName]) {
      customerSpending[order.customerName] += order.totalPrice;
    } else {
      customerSpending[order.customerName] = order.totalPrice;
    }
  });
  const topCustomers = Object.entries(customerSpending)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5)
    .map(([name, totalSpent]) => ({ name, totalSpent }));
  const topCustomer = topCustomers[0];

  return {
    totalOrders,
    totalRevenue,
    averageOrderValue,
    topCustomer,
    bestSellers: calculateBestSellers(orders),
    topCustomers
  };
});

function calculateBestSellers(orders) {
  const productSales = {};
  orders.forEach(order => {
    order.items.forEach(item => {
      if (productSales[item.name]) {
        productSales[item.name] += item.quantity;
      } else {
        productSales[item.name] = item.quantity;
      }
    });
  });
  return Object.entries(productSales)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5)
    .map(([name, totalSold]) => ({ name, totalSold }));
}

function updateAnalytics() {
  const orders = completedOrders.value;
  const revenueData = {};
  orders.forEach(order => {
    const period = new Date(order.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
    revenueData[period] = (revenueData[period] || 0) + order.totalPrice;
  });
  revenueChartData.value = {
    labels: Object.keys(revenueData),
    datasets: [{ label: 'Pendapatan (Rp)', data: Object.values(revenueData), backgroundColor: 'rgba(34, 197, 94, 0.5)', borderColor: 'rgba(34, 197, 94, 1)', borderWidth: 1 }]
  };
  const paymentData = {};
  orders.forEach(order => {
    const method = order.paymentDetails?.method || 'Tidak diketahui';
    paymentData[method] = (paymentData[method] || 0) + 1;
  });
  paymentMethodChartData.value = {
    labels: Object.keys(paymentData),
    datasets: [{ label: 'Jumlah Transaksi', data: Object.values(paymentData), backgroundColor: ['#22c55e', '#3b82f6', '#ef4444', '#f59e0b', '#8b5cf6'], borderWidth: 1 }]
  };
}

function exportToCSV() {
  const orders = completedOrders.value;
  if (orders.length === 0) {
    alert('Tidak ada data untuk diekspor dalam rentang tanggal ini.');
    return;
  }
  const headers = ['No. Nota', 'Tanggal', 'Pelanggan', 'Total', 'Metode'];
  const rows = orders.map(o => [o.id, new Date(o.createdAt).toLocaleString('id-ID'), o.customerName, o.totalPrice, o.paymentDetails?.method || 'Tidak diketahui']);
  let csvContent = "data:text/csv;charset=utf-8," + headers.join(',') + "\n";
  rows.forEach(e => { csvContent += e.join(',') + "\n"; });
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `laporan_penjualan_${dateRange.start || 'all'}_to_${dateRange.end || 'all'}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// --- FUNGSI LAINNYA (TIDAK DIUBAH) ---
const playNotificationSound = () => { /* ... */ };
const handleStorageChange = (event) => { if (event.key === 'mendingini_orders') { updateAnalytics(); } };
onMounted(() => { /* ... */ });
onUnmounted(() => { /* ... */ });
function handleCloseModal() { showModal.value = false; }
function handleClosePrintModal() { showPrintModal.value = false; orderToPrint.value = null; }
function handleOpenProcessModal(orderId) { /* ... */ }
function handleCloseProcessModal() { /* ... */ }
function handleProceedToPayment(orderId, cashierNote) { /* ... */ }
function handleCancelOrderFromModal(orderId, reason) { /* ... */ }
function handleCompleteOrder(orderId) { ordersStore.updateOrderStatus(orderId, 'completed'); }
function handleCancelOrder(orderId, note) { ordersStore.updateOrderStatus(orderId, 'cancelled', note); }
function handlePrintOrder(orderId) { orderToPrint.value = ordersStore.findOrder(orderId); showPrintModal.value = true; }
</script>