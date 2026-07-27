<script setup>
import { ref, onMounted } from 'vue'
import { useRegistrantsTable } from '../../composables/useRegistrantsTable.js'
import AdminLayout from '../../components/admin/AdminLayout.vue'
import DataTable from '../../components/admin/DataTable.vue'
import { XMarkIcon, FunnelIcon } from '@heroicons/vue/24/outline'

const {
  registrants, loading, error, search, statusFilter, categoryFilter,
  page, totalPages, fetchRegistrants,
  setSearch, setStatusFilter, setCategoryFilter, goToPage, exportCSV,
} = useRegistrantsTable()

const selectedRow = ref(null)
const searchInput = ref('')

const columns = [
  { key: 'registration_code', label: 'Kode' },
  { key: 'full_name', label: 'Nama' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'No. HP' },
  { key: 'city', label: 'Kota' },
  { key: 'category', label: 'Kategori' },
  { key: 'status', label: 'Status' },
  { key: 'created_at', label: 'Tgl. Daftar' },
]

const statusColors = {
  pending: 'text-amber-600 bg-amber-50',
  paid: 'text-green-600 bg-green-50',
  expired: 'text-red-600 bg-red-50',
  failed: 'text-red-600 bg-red-50',
  cancelled: 'text-granite bg-granite/10',
}

const categoryLabels = {
  bouldering: 'Bouldering',
  ascending_the_rock: 'Ascending on the Rock',
  speed_on_the_rock: 'Speed on the Rock',
  fun_competition: 'Fun Competition',
}

onMounted(fetchRegistrants)

function onSearch() {
  setSearch(searchInput.value)
}

function onRowClick(row) {
  selectedRow.value = row
}

function closeDetail() {
  selectedRow.value = null
}

function formatDate(iso) {
  if (!iso) return '-'
  return new Date(iso).toLocaleDateString('id-ID', { dateStyle: 'medium' })
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount)
}
</script>

<template>
  <AdminLayout>
    <div v-motion :initial="{ opacity: 0 }" :visible="{ opacity: 1 }">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-display font-bold text-forest">Pendaftar</h1>
          <p class="text-granite/50 font-body text-sm mt-1">Data pendaftar kompetisi HICFEST 2026</p>
        </div>
      </div>

      <!-- Search + Filters -->
      <div class="mt-6 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div class="flex gap-2 flex-1 w-full sm:w-auto">
          <input
            v-model="searchInput"
            type="text"
            placeholder="Cari nama, email, atau kode..."
            class="flex-1 px-4 py-2 rounded-lg border border-granite/20 font-body text-sm outline-none focus:border-canyon focus:ring-1 focus:ring-canyon/30 transition-colors"
            @keyup.enter="onSearch"
          />
          <button @click="onSearch" class="bg-forest hover:bg-forest/90 text-white px-4 py-2 rounded-lg text-sm font-body font-semibold transition-colors">Cari</button>
        </div>

        <div class="flex gap-2 w-full sm:w-auto">
          <select
            v-model="statusFilter"
            class="px-3 py-2 rounded-lg border border-granite/20 font-body text-sm outline-none focus:border-canyon transition-colors bg-white"
            @change="setStatusFilter(statusFilter)"
          >
            <option value="">Semua Status</option>
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
            <option value="expired">Expired</option>
            <option value="failed">Failed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <select
            v-model="categoryFilter"
            class="px-3 py-2 rounded-lg border border-granite/20 font-body text-sm outline-none focus:border-canyon transition-colors bg-white"
            @change="setCategoryFilter(categoryFilter)"
          >
            <option value="">Semua Kategori</option>
            <option value="bouldering">Bouldering</option>
            <option value="ascending_the_rock">Ascending on the Rock</option>
            <option value="speed_on_the_rock">Speed on the Rock</option>
            <option value="fun_competition">Fun Competition</option>
          </select>
          <button
            @click="exportCSV"
            class="border border-granite/20 hover:bg-granite/5 text-forest px-3 py-2 rounded-lg text-sm font-body transition-colors whitespace-nowrap"
          >
            Export CSV
          </button>
        </div>
      </div>

      <!-- Table -->
      <div class="mt-4">
        <DataTable
          :columns="columns"
          :rows="registrants"
          :loading="loading"
          :error="error"
          :page="page"
          :total-pages="totalPages"
          empty-message="Belum ada pendaftar · undang peserta untuk mendaftar!"
          @row-click="onRowClick"
          @prev-page="goToPage(page - 1)"
          @next-page="goToPage(page + 1)"
        >
          <template #cell-category="{ value }">
            {{ categoryLabels[value] || value }}
          </template>
          <template #cell-status="{ value }">
            <span class="text-xs font-body font-semibold px-2 py-0.5 rounded-full capitalize" :class="statusColors[value] || 'text-granite bg-granite/10'">
              {{ value === 'pending' ? 'Menunggu' : value === 'paid' ? 'Lunas' : value === 'expired' ? 'Kedaluwarsa' : value === 'failed' ? 'Gagal' : value === 'cancelled' ? 'Dibatalkan' : value }}
            </span>
          </template>
          <template #cell-created_at="{ value }">
            {{ formatDate(value) }}
          </template>
        </DataTable>
      </div>

      <!-- Detail Modal -->
      <Teleport to="body">
        <div
          v-if="selectedRow"
          class="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div class="fixed inset-0 bg-black/40" @click="closeDetail"></div>
          <div v-motion :initial="{ opacity: 0, scale: 0.95 }" :visible="{ opacity: 1, scale: 1 }" class="relative bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
            <button class="absolute top-4 right-4 text-granite/40 hover:text-granite" @click="closeDetail">
              <XMarkIcon class="w-5 h-5" />
            </button>
            <h2 class="text-lg font-display font-bold text-forest mb-1">Detail Pendaftar</h2>
            <p class="text-granite/40 text-xs font-mono mb-5">{{ selectedRow.registration_code }}</p>

            <dl class="space-y-3 text-sm font-body">
              <div class="flex justify-between"><dt class="text-granite/50">Nama</dt><dd class="text-forest font-medium text-right">{{ selectedRow.full_name }}</dd></div>
              <div class="flex justify-between"><dt class="text-granite/50">Email</dt><dd class="text-forest text-right">{{ selectedRow.email }}</dd></div>
              <div class="flex justify-between"><dt class="text-granite/50">No. HP</dt><dd class="text-forest text-right">{{ selectedRow.phone }}</dd></div>
              <div class="flex justify-between"><dt class="text-granite/50">Kota</dt><dd class="text-forest text-right">{{ selectedRow.city }}</dd></div>
              <div class="flex justify-between"><dt class="text-granite/50">Kategori</dt><dd class="text-forest text-right capitalize">{{ categoryLabels[selectedRow.category] || selectedRow.category }}</dd></div>
              <div class="flex justify-between"><dt class="text-granite/50">Status</dt><dd><span class="text-xs font-semibold px-2 py-0.5 rounded-full capitalize" :class="statusColors[selectedRow.status]">{{ selectedRow.status }}</span></dd></div>
              <div class="flex justify-between"><dt class="text-granite/50">Biaya</dt><dd class="text-forest font-semibold text-right">{{ formatCurrency(selectedRow.amount) }}</dd></div>
              <div class="flex justify-between"><dt class="text-granite/50">Kontak Darurat</dt><dd class="text-forest text-right">{{ selectedRow.emergency_contact }}</dd></div>
              <div class="flex justify-between"><dt class="text-granite/50">Tanggal Daftar</dt><dd class="text-forest text-right">{{ formatDate(selectedRow.created_at) }}</dd></div>
              <div v-if="selectedRow.paid_at" class="flex justify-between"><dt class="text-granite/50">Tanggal Bayar</dt><dd class="text-forest text-right">{{ formatDate(selectedRow.paid_at) }}</dd></div>
              <div v-if="selectedRow.xendit_invoice_url" class="flex justify-between">
                <dt class="text-granite/50">Invoice</dt>
                <dd><a :href="selectedRow.xendit_invoice_url" target="_blank" class="text-canyon hover:underline text-xs">Buka Invoice</a></dd>
              </div>
            </dl>
          </div>
        </div>
      </Teleport>
    </div>
  </AdminLayout>
</template>
