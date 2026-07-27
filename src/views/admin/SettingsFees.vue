<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from '../../lib/supabase.js'
import AdminLayout from '../../components/admin/AdminLayout.vue'

const categories = [
  { key: 'bouldering', label: 'Bouldering' },
  { key: 'ascending_the_rock', label: 'Ascending on the Rock' },
  { key: 'speed_on_the_rock', label: 'Speed on the Rock' },
  { key: 'fun_competition', label: 'Fun Competition' },
]

const fees = ref({})
const loading = ref(false)
const saving = ref(false)
const error = ref(null)
const success = ref(false)

onMounted(async () => {
  loading.value = true
  const { data } = await supabase.from('registration_fees').select('*')
  if (data) {
    data.forEach(f => { fees.value[f.category] = f.amount })
  }
  loading.value = false
})

async function save() {
  saving.value = true
  error.value = null
  success.value = false

  try {
    for (const cat of categories) {
      const amount = parseInt(fees.value[cat.key])
      if (isNaN(amount) || amount < 0) {
        error.value = `Nominal ${cat.label} tidak valid`
        saving.value = false
        return
      }
      await supabase
        .from('registration_fees')
        .upsert({ category: cat.key, amount, updated_at: new Date().toISOString() }, { onConflict: 'category' })
    }
    success.value = true
    setTimeout(() => { success.value = false }, 3000)
  } catch (err) {
    console.error('save fees error:', err)
    error.value = 'Gagal menyimpan biaya'
  } finally {
    saving.value = false
  }
}

function formatRp(val) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val || 0)
}
</script>

<template>
  <AdminLayout>
    <div v-motion :initial="{ opacity: 0 }" :visible="{ opacity: 1 }">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h1 class="text-2xl font-display font-bold text-forest">Biaya Pendaftaran</h1>
          <p class="text-granite/50 font-body text-sm mt-1">Atur nominal biaya per kategori</p>
        </div>
      </div>

      <div class="max-w-lg">
        <div class="bg-white rounded-xl border border-granite/10 p-6">
          <div v-if="loading" class="space-y-4">
            <div v-for="i in 4" :key="i" class="h-14 bg-granite/5 rounded animate-pulse"></div>
          </div>

          <div v-else class="space-y-4">
            <div v-for="cat in categories" :key="cat.key" class="flex items-center justify-between gap-4">
              <label class="text-sm font-body font-semibold text-forest flex-1">{{ cat.label }}</label>
              <div class="flex items-center gap-2">
                <span class="text-sm text-granite/50 font-body">Rp</span>
                <input
                  v-model.number="fees[cat.key]"
                  type="number"
                  min="0"
                  class="w-36 px-3 py-2 rounded-lg border border-granite/20 font-body text-sm outline-none focus:border-canyon transition-colors text-right"
                />
              </div>
            </div>
          </div>

          <div v-if="error" class="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm font-body">
            {{ error }}
          </div>

          <div v-if="success" v-motion :initial="{ opacity: 0, y: -10 }" :visible="{ opacity: 1, y: 0 }" class="mt-4 p-3 rounded-lg bg-green-50 border border-green-200 text-green-600 text-sm font-body flex items-center gap-2">
            <svg class="w-4 h-4" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
            Biaya berhasil disimpan
          </div>

          <button
            :disabled="saving"
            class="mt-6 bg-forest hover:bg-forest/90 disabled:bg-forest/50 text-white font-body font-semibold py-2.5 px-6 rounded-lg transition-all text-sm"
            @click="save"
          >
            {{ saving ? 'Menyimpan...' : 'Simpan' }}
          </button>
        </div>

        <p class="mt-4 text-xs text-granite/40 font-body">
          Perubahan langsung terlihat di halaman pendaftaran publik.
        </p>
      </div>
    </div>
  </AdminLayout>
</template>
