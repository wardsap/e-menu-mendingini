<template>
 <main class="flex flex-col min-h-screen">
    <TheHeader />
    <div class="flex-grow container mx-auto px-4 py-8">
      <!-- Pemilihan Tipe Pesanan -->
      <section class="mb-8 text-center">
        <h2 class="text-2xl font-semibold mb-4">Selamat Datang di Mendingini</h2>
        <p class="text-gray-600 mb-4">Silakan pilih jenis pesanan Anda:</p>
        <div class="inline-flex rounded-lg border border-gray-600 bg-gray-800 p-1">
        <button
          @click="cartStore.orderType = 'dine-in'"
          :class="['px-4 py-2 rounded-md text-sm font-medium transition-colors', cartStore.orderType === 'dine-in' ? 'bg-primary-600 text-white' : 'text-gray-300 hover:bg-gray-700']"
        >
          Dine-In
        </button>
          <button
            @click="cartStore.orderType = 'take-away'"
            :class="['px-4 py-2 rounded-md text-sm font-medium transition-colors', cartStore.orderType === 'take-away' ? 'bg-primary-500 text-white' : 'text-gray-700 hover:bg-gray-100']"
          >
            Take-Away
          </button>
        </div>
      </section>

      <!-- Input Nama Pelanggan -->
      <section class="mb-8 max-w-md mx-auto space-y-4">
  <div>
    <label for="customer-name" class="block text-sm font-medium text-gray-700">Nama Pemesan</label>
    <input type="text" id="customer-name" v-model="cartStore.customerName" placeholder="Masukkan nama Anda" class="mt-1 block w-full px-3 py-2 bg-gray-800 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm">
  </div>
  <div>
    <label for="customer-phone" class="block text-sm font-medium text-gray-700">Nomor HP/WA</label>
    <input type="tel" id="customer-phone" v-model="cartStore.customerPhone" placeholder="Contoh: 08123456789" class="mt-1 block w-full px-3 py-2 bg-gray-800 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm">
  </div>
</section>

      <!-- Menu Makanan -->
      <section class="mb-12">
        <h3 class="text-xl font-semibold mb-6 border-b pb-2">Makanan</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="item in menuStore.getFoodItems()" :key="item.id" class="bg-gray-800 rounded-lg shadow-md overflow-hidden transform transition-transform duration-300 hover:scale-105 border border-gray-700">
            <img :src="item.image" :alt="item.name" class="w-full h-48 object-cover">
            <div class="p-4">
              <h4 class="font-semibold text-lg">{{ item.name }}</h4>
              <p class="text-primary-600 font-bold">Rp. {{ item.price.toLocaleString('id-ID') }}</p>
              <AddToCartForm :item="item" />
            </div>
          </div>
        </div>
      </section>

      <!-- Menu Minuman -->
      <section>
        <h3 class="text-xl font-semibold mb-6 border-b pb-2">Minuman</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="item in menuStore.getDrinkItems()" :key="item.id" class="bg-gray-800 rounded-lg shadow-md overflow-hidden transform transition-transform duration-300 hover:scale-105">
            <img :src="item.image" :alt="item.name" class="w-full h-48 object-cover">
            <div class="p-4">
              <h4 class="font-semibold text-lg">{{ item.name }}</h4>
              <p class="text-primary-600 font-bold">Rp. {{ item.price.toLocaleString('id-ID') }}</p>
              <AddToCartForm :item="item" />
            </div>
          </div>
        </div>
      </section>
    </div> <!-- <<=== INI ADALAH TAG PENUTUP YANG HILANG -->

    <!-- Floating Cart Button -->
    <div v-if="cartStore.totalItems > 0" class="fixed bottom-6 right-6 z-50">
      <router-link to="/checkout" class="bg-primary-600 text-white p-4 rounded-full shadow-lg hover:bg-primary-700 transition-colors flex items-center space-x-2">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <span class="font-semibold">{{ cartStore.totalItems }}</span>
      </router-link>
    </div>
    <TheFooter />
  </main>
</template>

<script setup>
import { onMounted } from 'vue';
import { useMenuStore } from '../stores/menu';
import { useCartStore } from '../stores/cart';
import TheHeader from '../components/TheHeader.vue';
import TheFooter from '../components/TheFooter.vue';
import AddToCartForm from '../components/AddToCartForm.vue';

const menuStore = useMenuStore();
const cartStore = useCartStore();

onMounted(() => {
  cartStore.clearCart();
});
</script>