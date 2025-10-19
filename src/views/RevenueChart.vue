<template>
  <div class="relative h-64">
    <canvas ref="chartCanvas"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, nextTick } from 'vue';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  // --- TAMBAHAN/PERUBAHAN ---
  BarElement, // Impor elemen untuk grafik batang
  Title,
  Tooltip,
  Legend
} from 'chart.js';
// --- TAMBAHAN/PERUBAHAN ---
import { Line, Bar } from 'vue-chartjs'; // Impor tipe Bar juga

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  // --- TAMBAHAN/PERUBAHAN ---
  BarElement, // Daftarkan elemen batang agar bisa digunakan
  Title,
  Tooltip,
  Legend
);

const props = defineProps({
  chartData: {
    type: Object,
    required: true
  },
  // --- TAMBAHAN/PERUBAHAN ---
  chartType: { // Tambah properti untuk menerima tipe grafik dari luar
    type: String,
    default: 'bar' // Defaultnya adalah bar, bisa diubah jadi 'line'
  }
});

const chartCanvas = ref(null);
let myChart = null;

onMounted(async () => {
  await nextTick();
  if (chartCanvas.value) {
    const ctx = chartCanvas.value.getContext('2d');
    myChart = new ChartJS(ctx, {
      // --- TAMBAHAN/PERUBAHAN ---
      type: props.chartType, // Gunakan tipe grafik dari props, bukan 'line' yang hardcode
      data: props.chartData,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: '#D1D5DB' }
          },
          tooltip: {
            mode: 'index',
            intersect: false,
          },
        },
        scales: {
          x: {
            ticks: { color: '#9CA3AF' },
            grid: { color: '#374151' }
          },
          y: {
            ticks: { color: '#9CA3AF' },
            grid: { color: '#374151' }
          }
        }
      }
    });
  }
});

watch(() => props.chartData, (newData) => {
  if (myChart) {
    myChart.data = newData;
    myChart.update();
  }
});

// --- TAMBAHAN/PERUBAHAN ---
// Watcher baru untuk menangani perubahan tipe grafik (misal dari 'bar' ke 'line')
watch(() => props.chartType, () => {
  if (myChart) {
    myChart.destroy(); // Hancurkan grafik lama untuk mencegah error
    // Buat grafik baru dengan tipe yang baru
    const ctx = chartCanvas.value.getContext('2d');
    myChart = new ChartJS(ctx, {
      type: props.chartType,
      data: props.chartData,
      options: { /* ... options yang sama */ }
    });
  }
});
</script>