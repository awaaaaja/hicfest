<script setup>
import { onMounted, computed } from 'vue'
import { useTraffic } from '../../composables/useTraffic.js'
import AdminLayout from '../../components/admin/AdminLayout.vue'
import StatCard from '../../components/admin/StatCard.vue'
import { EyeIcon, UserGroupIcon, DocumentTextIcon } from '@heroicons/vue/24/outline'
import { Line } from 'vue-chartjs'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

const { summary, pageViewsPerDay, topPages, loading, error, days, fetchTraffic, setDays } = useTraffic()

onMounted(fetchTraffic)

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: { backgroundColor: '#1B3A2B', titleFont: { family: 'Inter, sans-serif' }, bodyFont: { family: 'Inter, sans-serif' } },
  },
  scales: {
    x: { grid: { display: false }, ticks: { font: { family: 'Inter, sans-serif', size: 11 }, color: '#A0A89A', maxTicksLimit: 10 } },
    y: { beginAtZero: true, grid: { color: 'rgba(74, 79, 69, 0.06)' }, ticks: { font: { family: 'Inter, sans-serif', size: 11 }, color: '#A0A89A', stepSize: 1 } },
  },
}

const chartData = computed(() => ({
  labels: pageViewsPerDay.value.map(d => {
    const parts = d.date.split('-')
    return `${parts[2]}/${parts[1]}`
  }),
  datasets: [{
    data: pageViewsPerDay.value.map(d => d.count),
    borderColor: '#1B3A2B',
    backgroundColor: 'rgba(27, 58, 43, 0.08)',
    fill: true,
    tension: 0.3,
    pointRadius: 2,
    pointHoverRadius: 4,
  }],
}))
</script>

<template>
  <AdminLayout>
    <div v-motion :initial="{ opacity: 0 }" :visible="{ opacity: 1 }">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-display font-bold text-forest">Traffic</h1>
          <p class="text-granite/50 font-body text-sm mt-1">Statistik kunjungan halaman</p>
        </div>
        <div v-if="error" class="mt-4 p-4 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm font-body">
          {{ error }}
        </div>
        <div class="flex gap-2">
          <button
            v-for="d in [7, 14, 30]"
            :key="d"
            class="px-3 py-1.5 rounded-lg text-sm font-body font-semibold transition-colors"
            :class="days === d ? 'bg-forest text-white' : 'bg-white border border-granite/20 text-granite/60 hover:text-forest'"
            @click="setDays(d)"
          >
            {{ d }} Hari
          </button>
        </div>
      </div>

      <!-- Stat cards -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        <StatCard label="Total Kunjungan" :value="summary.totalVisits" :loading="loading" :icon="EyeIcon" />
        <StatCard label="Sesi Unik" :value="summary.uniqueSessions" :loading="loading" :icon="UserGroupIcon" />
        <StatCard label="Rata-rata/Hari" :value="days > 0 ? Math.round(summary.totalVisits / days) : 0" :loading="loading" :icon="DocumentTextIcon" />
      </div>

      <!-- Chart + Top Pages -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div class="lg:col-span-2 bg-white rounded-xl border border-granite/10 p-5">
          <h3 class="text-sm font-semibold font-body text-forest mb-4">Tren Kunjungan Harian</h3>
          <div v-if="loading" class="h-48 bg-granite/5 rounded animate-pulse"></div>
          <div v-else-if="!pageViewsPerDay.length" class="h-48 flex items-center justify-center text-granite/40 text-sm font-body">Belum ada data kunjungan</div>
          <div v-else class="h-48"><Line :data="chartData" :options="chartOptions" /></div>
        </div>

        <div class="bg-white rounded-xl border border-granite/10 p-5">
          <h3 class="text-sm font-semibold font-body text-forest mb-4">Halaman Terpopuler</h3>
          <div v-if="loading" class="space-y-3">
            <div v-for="i in 5" :key="i" class="h-6 bg-granite/10 rounded animate-pulse"></div>
          </div>
          <div v-else-if="!topPages.length" class="flex items-center justify-center h-40 text-granite/40 text-sm font-body">Belum ada data</div>
          <div v-else class="space-y-2">
            <div v-for="page in topPages" :key="page.path" class="flex items-center justify-between py-1.5 border-b border-granite/5 last:border-0">
              <span class="text-sm font-body text-forest truncate flex-1">{{ page.path || '/' }}</span>
              <span class="text-xs font-mono text-granite/50 ml-2 flex-shrink-0">{{ page.views }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>
