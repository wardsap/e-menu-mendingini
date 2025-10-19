<template>
  <div class="relative h-64">
    <canvas ref="chartCanvas"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, nextTick } from 'vue';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from 'chart.js';
import { Pie } from 'vue-chartjs';

ChartJS.register(ArcElement, Tooltip, Legend, Title);

const props = defineProps({
  chartData: { type: Object, required: true }
});

const chartCanvas = ref(null);
let myChart = null;

onMounted(async () => {
  await nextTick();
  if (chartCanvas.value) {
    const ctx = chartCanvas.value.getContext('2d');
    myChart = new ChartJS(ctx, {
      type: 'pie',
      data: props.chartData,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', labels: { color: '#D1D5DB' } },
          tooltip: { mode: 'index', intersect: false, },
          title: { display: false }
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
</script>