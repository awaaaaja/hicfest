<script setup>
import { onMounted, computed } from 'vue'
import { useRegistrationsStats } from '../../composables/useRegistrationsStats.js'
import { usePageView } from '../../composables/usePageView.js'
import { useTraffic } from '../../composables/useTraffic.js'
import AdminLayout from '../../components/admin/AdminLayout.vue'
import StatCard from '../../components/admin/StatCard.vue'
import { UsersIcon, CheckCircleIcon, CurrencyDollarIcon, ChartBarSquareIcon } from '@heroicons/vue/24/outline'
import { Bar, Line } from 'vue-chartjs'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler)

const { stats, categoryBreakdown, registrationsPerDay, loading, error: statsError, fetchStats } = useRegistrationsStats()
const { summary: trafficSummary, pageViewsPerDay, loading: trafficLoading, error: trafficError, fetchTraffic } = useTraffic()

onMounted(() => {
  fetchStats()
  fetchTraffic()
})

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

const regChartData = computed(() => ({
  labels: registrationsPerDay.value.map(d => {
    const parts = d.date.split('-')
    return `${parts[2]}/${parts[1]}`
  }),
  datasets: [{
    data: registrationsPerDay.value.map(d => d.count),
    borderColor: '#E8630C',
    backgroundColor: 'rgba(232, 99, 12, 0.08)',
    fill: true,
    tension: 0.3,
    pointRadius: 2,
    pointHoverRadius: 4,
  }],
}))

const pvChartData = computed(() => ({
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

const categoryLabels = {
  bouldering: 'Bouldering',
  ascending_the_rock: 'Ascending on the Rock',
  speed_on_the_rock: 'Speed on the Rock',
  fun_competition: 'Fun Competition',
}

const barChartData = computed(() => ({
  labels: categoryBreakdown.value.map(d => categoryLabels[d.category] || d.category),
  datasets: [{
    data: categoryBreakdown.value.map(d => d.total),
    backgroundColor: categoryBreakdown.value.map((_, i) => ['#E8630C', '#1B3A2B', '#C9A24B', '#4A4F45'][i]),
    borderRadius: 4,
  }],
}))

const barOptions = {
  ...chartOptions,
  plugins: {
    ...chartOptions.plugins,
    tooltip: {
      ...chartOptions.plugins.tooltip,
      callbacks: {
        label: (ctx) => {
          const item = categoryBreakdown.value[ctx.dataIndex]
          return `${item.total} pendaftar (${item.paid} terbayar)`
        },
      },
    },
  },
  scales: {
    ...chartOptions.scales,
    y: { ...chartOptions.scales.y, ticks: { ...chartOptions.scales.y.ticks, stepSize: 1 } },
  },
}
</script>

<template>
  <AdminLayout>
    <div v-motion :initial="{ opacity: 0 }" :visible="{ opacity: 1 }">
      <h1 class="text-2xl font-display font-bold text-forest">Dashboard</h1>
      <p class="text-granite/50 font-body text-sm mt-1">Ringkasan pendaftaran HICFEST 2026</p>

      <!-- Error states -->
      <div v-if="statsError || trafficError" class="mt-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm font-body">
        {{ statsError || trafficError }}
      </div>

      <!-- Stat Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <StatCard label="Total Pendaftar" :value="stats.total" :loading="loading" :icon="UsersIcon" />
        <StatCard label="Telah Dibayar" :value="stats.paid" :loading="loading" :icon="CheckCircleIcon" />
        <StatCard label="Total Revenue" :value="stats.revenue" :format="'currency'" :loading="loading" :icon="CurrencyDollarIcon" />
        <StatCard label="Kunjungan 7 Hari" :value="trafficSummary.totalVisits" :loading="loading" :icon="ChartBarSquareIcon" />
      </div>

      <!-- Charts row -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div class="bg-white rounded-xl border border-granite/10 p-5">
          <h3 class="text-sm font-semibold font-body text-forest mb-4">Pendaftaran per Hari (30 hari)</h3>
          <div v-if="loading" class="h-48 bg-granite/5 rounded animate-pulse"></div>
          <div v-else-if="!registrationsPerDay.length" class="h-48 flex items-center justify-center text-granite/40 text-sm font-body">Belum ada data</div>
          <div v-else class="h-48"><Line :data="regChartData" :options="chartOptions" /></div>
        </div>

        <div class="bg-white rounded-xl border border-granite/10 p-5">
          <h3 class="text-sm font-semibold font-body text-forest mb-4">Page Views per Hari (30 hari)</h3>
          <div v-if="loading" class="h-48 bg-granite/5 rounded animate-pulse"></div>
          <div v-else-if="!pageViewsPerDay.length" class="h-48 flex items-center justify-center text-granite/40 text-sm font-body">Belum ada data</div>
          <div v-else class="h-48"><Line :data="pvChartData" :options="chartOptions" /></div>
        </div>
      </div>

      <!-- Category breakdown -->
      <div class="mt-6">
        <div class="bg-white rounded-xl border border-granite/10 p-5">
          <h3 class="text-sm font-semibold font-body text-forest mb-4">Breakdown per Kategori</h3>
          <div v-if="loading" class="h-48 bg-granite/5 rounded animate-pulse"></div>
          <div v-else-if="!categoryBreakdown.length" class="h-48 flex items-center justify-center text-granite/40 text-sm font-body">Belum ada data</div>
          <div v-else class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="h-48"><Bar :data="barChartData" :options="barOptions" /></div>
            <div class="space-y-3 flex flex-col justify-center">
              <div v-for="item in categoryBreakdown" :key="item.category" class="flex items-center justify-between py-2 border-b border-granite/5 last:border-0">
                <span class="text-sm font-body text-forest capitalize">{{ categoryLabels[item.category] || item.category.replace(/_/g, ' ') }}</span>
                <div class="text-right">
                  <span class="text-sm font-semibold font-body text-forest">{{ item.total }}</span>
                  <span class="text-xs text-granite/40 ml-2">{{ item.paid }} terbayar</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>
