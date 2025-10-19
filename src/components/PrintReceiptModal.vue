<template>
  <Transition name="modal">
    <div v-if="show" class="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
      <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <!-- Background overlay -->
        <Transition>
          <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true"></div>
        </Transition>

        <!-- Modal panel -->
        <Transition>
          <div class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
            
            <!-- --- PERUBAHAN 1: TAMBAHKAN JUDUL MODAL --- -->
            <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4 screen-only">
              <div class="sm:flex sm:items-start">
                <div class="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-green-100 sm:mx-0 sm:h-10 sm:w-10">
                  <svg class="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left flex-grow">
                  <h3 class="text-lg leading-6 font-medium text-gray-900" id="modal-title">
                    Cetak Nota Pesanan
                  </h3>
                  <div class="mt-2">
                    <p class="text-sm text-gray-500">
                      Pastikan detail pesanan sudah benar sebelum mencetak.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- --- PERUBAHAN 2: PERCANTIK DAN ATUR TOMBOL --- -->
            <div class="bg-gray-50 px-4 py-6 sm:px-6 sm:flex sm:flex-row sm:justify-center sm:space-x-4 border-b screen-only">
              <button @click="handlePrint" class="w-full inline-flex justify-center rounded-lg border border-transparent shadow-sm px-6 py-3 bg-primary-600 text-base font-semibold text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all duration-200 transform hover:scale-105 sm:w-auto">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Cetak Nota
              </button>
              <button @click="$emit('close')" class="mt-3 w-full inline-flex justify-center rounded-lg border border-gray-300 shadow-sm px-6 py-3 bg-white text-base font-semibold text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 transform hover:scale-105 sm:mt-0 sm:w-auto">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
                Tutup
              </button>
            </div>

            <!-- Area Nota (Tidak berubah) -->
            <div class="p-4 max-h-96 overflow-y-auto bg-white">
              <div id="print-area" class="print-receipt">
                <!-- ... (konten nota tidak berubah) ... -->
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </Transition>
</template>

<script setup>
// --- SCRIPT SETUP TIDAK BERUBAH, PASTIKAN SUDAH BENAR ---
import { defineProps, defineEmits } from 'vue';

const props = defineProps(['show', 'order']);
defineEmits(['close']);

function handlePrint() {
  if (!props.order) {
    console.error("Data order tidak ditemukan untuk dicetak.");
    return;
  }
  const order = props.order;

  const printContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Nota Pembayaran - ${order.id}</title>
      <style>
        body { font-family: 'Courier New', Courier, monospace; font-size: 12pt; line-height: 1.4; margin: 0; padding: 20px; color: black; background: white; }
        header { text-align: center; margin-bottom: 20px; }
        h1 { margin: 0; }
        p { margin: 4px 0; }
        hr { border: none; border-top: 1px dashed #ccc; margin: 10px 0; }
        table { width: 100%; border-collapse: collapse; }
        th, td { text-align: left; padding: 4px 0; }
        th { font-weight: bold; }
        td:last-child, th:last-child { text-align: right; }
        .total { font-weight: bold; font-size: 1.2em; border-top: 1px solid black; padding-top: 8px; }
        footer { text-align: center; margin-top: 20px; font-size: 0.9em; color: #555; }
      </style>
    </head>
    <body>
      <header><h1>Mendingini</h1><p>Jl. Raya No. 123, Jakarta</p><p>Telp: 021-12345678</p><hr></header>
      <main>
        <p><strong>No. Nota:</strong> ${order.id}</p>
        <p><strong>Tanggal:</strong> ${new Date(order.createdAt).toLocaleString('id-ID')}</p>
        <p><strong>Kasir:</strong> ${order.paymentDetails?.cashier || 'Kasir'}</p>
        <p><strong>Pelanggan:</strong> ${order.customerName} (${order.customerPhone})</p>
        <hr>
        <table><thead><tr><th>Item</th><th>Qty</th><th>Total</th></tr></thead><tbody>
          ${order.items.map(item => `<tr><td>${item.name}</td><td>${item.quantity}</td><td>Rp. ${(item.price * item.quantity).toLocaleString('id-ID')}</td></tr>`).join('')}
        </tbody></table><hr>
        <p><strong>Metode:</strong> ${order.paymentDetails?.method || 'Tidak diketahui'}</p>
        ${order.paymentDetails?.method === 'cash' ? `
          <p><strong>Diterima (Tunai):</strong> Rp. ${order.paymentDetails.cashReceived.toLocaleString('id-ID')}</p>
          <p><strong>Kembalian:</strong> Rp. ${order.paymentDetails.change.toLocaleString('id-ID')}</p>
        ` : ''}
        <p class="total">TOTAL: Rp. ${order.totalPrice.toLocaleString('id-ID')}</p>
      </main>
      <footer><hr><p>Terima kasih atas kunjungan Anda</p><p>Barang yang sudah dibeli tidak dapat dikembalikan</p></footer>
    </body>
    </html>
  `;
  const printWindow = window.open('', '_blank');
  printWindow.document.write(printContent);
  printWindow.document.close();
  printWindow.focus();
  printWindow.print();
  printWindow.close();
}
</script>

<style scoped>
/* --- STYLE TIDAK BERUBAH --- */
.screen-only { display: block; }
</style>

<style>
@media print { .screen-only { display: none !important; } }
</style>