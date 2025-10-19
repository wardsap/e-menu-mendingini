<template>
  <main class="flex-grow flex items-center justify-center bg-gray-900">
    <div class="max-w-md w-full bg-gray-800 p-8 rounded-lg shadow-md border border-gray-700">
      <div class="flex justify-center mb-6">
        <img src="../assets/logo-placeholder.svg" alt="Logo" class="h-16 w-16">
      </div>
      <h2 class="text-2xl font-bold text-center mb-6 text-gray-100">Login Staff</h2>
      <form @submit.prevent="handleLogin">
        <div class="mb-4">
          <label for="username" class="block text-sm font-medium text-gray-300">Username</label>
          <input type="text" id="username" v-model="username" required class="mt-1 block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 text-gray-100">
        </div>
        <div class="mb-6">
          <label for="password" class="block text-sm font-medium text-gray-300">Password</label>
          <input type="password" id="password" v-model="password" required class="mt-1 block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 text-gray-100">
        </div>
        <button type="submit" :disabled="isLoading" class="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50">
          <span v-if="isLoading">Loading...</span>
          <span v-else>Login</span>
        </button>
        <p v-if="errorMessage" class="mt-4 text-center text-sm text-red-600">{{ errorMessage }}</p>
      </form>
      <div class="mt-6 text-center text-xs text-gray-500">
        <p>Kasir: kasir1 / kasir123</p>
        <p>Manager: manager1 / manager123</p>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const username = ref('');
const password = ref('');
const isLoading = ref(false);
const errorMessage = ref('');

async function handleLogin() {
  isLoading.value = true;
  errorMessage.value = '';
  
  // Simulasi delay network
  await new Promise(resolve => setTimeout(resolve, 500));

  const result = authStore.login(username.value, password.value);
  
  if (result.success) {
    const role = authStore.user.role;
    router.push(role === 'manager' ? '/manager' : '/cashier');
  } else {
    errorMessage.value = result.message;
  }
  
  isLoading.value = false;
}
</script>