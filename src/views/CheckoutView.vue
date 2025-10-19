<template>
  <main class="flex flex-col min-h-screen">
    <TheHeader />
    <div class="flex-grow container mx-auto px-4 py-8 max-w-3xl">
      <h1 class="text-3xl font-bold mb-6">Keranjang Anda</h1>

      <div v-if="cartStore.items.length === 0" class="text-center py-12">
        <p class="text-gray-500">Keranjang Anda kosong.</p>
        <router-link to="/" class="mt-4 inline-block bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700">
          Kembali ke Menu
        </router-link>
      </div>

      <div v-else>
    <div class="bg-gray-800 rounded-lg shadow-md p-6 mb-6 border border-gray-700">
    <h2 class="text-xl font-semibold mb-4 text-gray-100">Detail Pesanan</h2>
        <p class="text-gray-300"><strong>Nama:</strong> {{ cartStore.customerName || 'Tidak ada' }}</p>
        <p class="text-gray-300"><strong>No. HP/WA:</strong> {{ cartStore.customerPhone || 'Tidak ada' }}</p>
        <p class="text-gray-300"><strong>Jenis Pesanan:</strong> {{ cartStore.orderType === 'dine-in' ? 'Dine-In' : 'Take-Away' }}</p>
  </div>

        <ul class="space-y-4 mb-6">
        <li v-for="(item, index) in cartStore.items" :key="index" class="flex justify-between items-center bg-gray-800 p-4 rounded-lg shadow border border-gray-700">
            <div>
            <span class="font-medium text-gray-100">{{ item.name }} (x{{ item.quantity }})</span>
            <p v-if="item.note" class="text-sm text-gray-500">Catatan: {{ item.note }}</p>
          </div>
            <div class="flex items-center space-x-4">
              <span class="font-semibold">Rp. {{ (item.price * item.quantity).toLocaleString('id-ID') }}</span>
              <button @click="cartStore.removeItem(index)" class="text-red-500 hover:text-red-700">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
              </button>
            </div>
          </li>
        </ul>

        <div class="border-t pt-4">
          <div class="flex justify-between items-center text-xl font-bold mb-6">
            <span>Total:</span>
            <span>Rp. {{ cartStore.totalPrice.toLocaleString('id-ID') }}</span>
          </div>
          <button @click="submitOrder" :disabled="!isFormValid" class="w-full bg-primary-600 text-white py-3 rounded-md font-semibold hover:bg-primary-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed">
    Konfirmasi Pesanan
  </button>
        </div>
      </div>
    </div>
    <TheFooter />
  </main>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useCartStore } from '../stores/cart';
import { useOrdersStore } from '../stores/orders';
import TheHeader from '../components/TheHeader.vue';
import TheFooter from '../components/TheFooter.vue';

const router = useRouter();
const cartStore = useCartStore();
const ordersStore = useOrdersStore();
const isFormValid = computed(() => {
  return cartStore.customerName.trim() !== '' && cartStore.customerPhone.trim() !== '';
});

function submitOrder() {
  if (!isFormValid.value) {
    alert('Mohon lengkapi nama dan nomor HP/WA Anda.');
    return;
  }

  const orderData = {
    customerName: cartStore.customerName,
    orderType: cartStore.orderType,
    items: cartStore.items,
    totalPrice: cartStore.totalPrice,
  };

  const orderId = ordersStore.addOrder(orderData);

  alert(`Pesanan berhasil! Nomor antrian Anda: #${String(orderId).padStart(3, '0')}`);
  
  cartStore.clearCart();
  router.push('/');
}
</script>