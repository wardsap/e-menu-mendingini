<template>
  <div class="bg-gray-800 p-6 rounded-lg shadow border border-gray-700">
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-xl font-semibold text-gray-100">Daftar Akun Kasir</h2>
      <button @click="showCreateModal = true" class="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 text-sm font-medium">
        + Tambah Kasir Baru
      </button>
    </div>
    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-600">
        <thead class="bg-gray-700">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Username</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Nama</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Role</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Aksi</th>
          </tr>
        </thead>
        <tbody class="bg-gray-800 divide-y divide-gray-600">
          <tr v-for="user in authStore.users" :key="user.id">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-200">{{ user.username }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{{ user.name }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{{ user.role }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
              <button @click="resetPassword(user)" class="text-indigo-400 hover:text-indigo-300 mr-4">Reset Password</button>
              <button v-if="user.role !== 'manager'" @click="deleteUser(user)" class="text-red-400 hover:text-red-300">Hapus</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal Tambah User -->
    <div v-if="showCreateModal" class="fixed inset-0 z-50 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen px-4">
        <div class="fixed inset-0 bg-gray-900 bg-opacity-75" @click="showCreateModal = false"></div>
        <div class="relative bg-gray-800 rounded-lg text-left overflow-hidden shadow-xl max-w-md w-full p-6 border border-gray-600">
          <h3 class="text-lg font-medium text-gray-100 mb-4">Tambah Kasir Baru</h3>
          <form @submit.prevent="createUser">
            <div class="mb-4"><label class="block text-sm font-medium text-gray-300">Username</label><input v-model="newUser.username" type="text" required class="mt-1 block w-full bg-gray-700 border border-gray-600 text-gray-100 rounded-md px-3 py-2" /></div>
            <div class="mb-4"><label class="block text-sm font-medium text-gray-300">Nama Lengkap</label><input v-model="newUser.name" type="text" required class="mt-1 block w-full bg-gray-700 border border-gray-600 text-gray-100 rounded-md px-3 py-2" /></div>
            <div class="mb-4"><label class="block text-sm font-medium text-gray-300">Password</label><input v-model="newUser.password" type="password" required class="mt-1 block w-full bg-gray-700 border border-gray-600 text-gray-100 rounded-md px-3 py-2" /></div>
            <div class="flex justify-end space-x-2">
              <button type="button" @click="showCreateModal = false" class="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-500">Batal</button>
              <button type="submit" class="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700">Buat</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';

const authStore = useAuthStore();
const showCreateModal = ref(false);
const newUser = ref({ username: '', name: '', password: '', role: 'cashier' });

function createUser() {
  // Cek username sudah ada
  if (authStore.users.some(u => u.username === newUser.value.username)) {
    alert('Username sudah ada!');
    return;
  }
  const id = Math.max(...authStore.users.map(u => u.id)) + 1;
  authStore.users.push({ ...newUser.value, id });
  alert('Akun kasir berhasil dibuat!');
  showCreateModal.value = false;
  newUser.value = { username: '', name: '', password: '', role: 'cashir' };
}

function resetPassword(user) {
  const newPassword = prompt(`Masukkan password baru untuk ${user.username}:`);
  if (newPassword) {
    user.password = newPassword;
    alert(`Password untuk ${user.username} telah diubah.`);
  }
}

function deleteUser(user) {
  if (confirm(`Apakah Anda yakin ingin menghapus akun ${user.username}?`)) {
    const index = authStore.users.findIndex(u => u.id === user.id);
    if (index > -1) {
      authStore.users.splice(index, 1);
      alert('Akun berhasil dihapus.');
    }
  }
}
</script>