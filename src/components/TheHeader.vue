<template>
  <header class="bg-gray-800 shadow-sm sticky top-0 z-40 border-b border-gray-700">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <div class="flex items-center space-x-3">
          <img src="../assets/logo-placeholder.svg" alt="Mendingini Logo" class="h-8 w-8">
          <span class="text-xl font-semibold text-gray-100">Mendingini</span>
        </div>
        <nav class="flex space-x-4">
          <router-link to="/" class="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
            Menu
          </router-link>
          <!-- TOMBOL DASHBOARD INI DITAMBAHKAN KEMBALI -->
          <router-link v-if="isLoggedIn" :to="dashboardLink" class="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
            Dashboard
          </router-link>
          <router-link v-if="!isLoggedIn" to="/login" class="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
            Login Staff
          </router-link>
          <div v-else class="flex items-center space-x-4">
            <span class="text-sm text-gray-300">Halo, {{ currentUser.name }}</span>
            <button @click="handleLogout" class="text-red-400 hover:text-red-300 text-sm font-medium">
              Logout
            </button>
          </div>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const isLoggedIn = computed(() => authStore.isAuthenticated);
const currentUser = computed(() => authStore.user);

// Fungsi untuk menentukan link dashboard yang benar
const dashboardLink = computed(() => {
  if (currentUser.value?.role === 'manager') {
    return '/manager';
  }
  return '/cashier';
});

function handleLogout() {
  authStore.logout();
  router.push('/');
}
</script>