import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useAuthStore = defineStore('auth', () => {
  // Data pengguna (hardcoded untuk simulasi)
  const users = ref([
    { id: 1, username: 'kasir1', password: 'kasir123', role: 'cashier', name: 'Kasir Satu' },
    { id: 2, username: 'manager1', password: 'manager123', role: 'manager', name: 'Manager Utama' },
  ]);

  const user = ref(null); // User yang sedang login

  const isAuthenticated = computed(() => !!user.value);

  function login(username, password) {
    const foundUser = users.value.find(u => u.username === username && u.password === password);
    if (foundUser) {
      user.value = foundUser;
      // Di aplikasi nyata, token akan disimpan di localStorage
      localStorage.setItem('authUser', JSON.stringify(foundUser));
      return { success: true };
    }
    return { success: false, message: 'Username atau password salah.' };
  }

  function logout() {
    user.value = null;
    localStorage.removeItem('authUser');
  }

  // Cek localStorage saat aplikasi dimuat
  function initializeAuth() {
    const storedUser = localStorage.getItem('authUser');
    if (storedUser) {
      user.value = JSON.parse(storedUser);
    }
  }

  return { user, isAuthenticated, login, logout, initializeAuth };
});