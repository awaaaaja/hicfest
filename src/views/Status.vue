<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusResultCard from '../components/status/StatusResultCard.vue'

const route = useRoute()
const router = useRouter()

const codeInput = ref('')
const result = ref(null)
const loading = ref(false)
const error = ref(null)
const mode = ref('form')

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL

onMounted(() => {
  const codeParam = route.query.code
  if (codeParam) {
    codeInput.value = codeParam
    fetchStatus(codeParam)
  }
})

async function fetchStatus(code) {
  loading.value = true
  error.value = null
  result.value = null

  try {
    const res = await fetch(
      `${supabaseUrl}/functions/v1/registration-status?code=${encodeURIComponent(code)}`
    )
    const data = await res.json()

    if (!res.ok) {
      if (res.status === 404) {
        error.value = { type: 'not_found', message: data.error || 'Kode pendaftaran tidak ditemukan, periksa kembali' }
      } else {
        error.value = { type: 'error', message: data.error || 'Terjadi kesalahan, silakan coba lagi' }
      }
      return
    }

    result.value = data
  } catch {
    error.value = { type: 'network', message: 'Gagal terhubung ke server, periksa koneksi internet Anda' }
  } finally {
    loading.value = false
  }
}

function handleSubmit() {
  const code = codeInput.value.trim().toUpperCase()
  if (!code) {
    error.value = { type: 'validation', message: 'Masukkan kode pendaftaran' }
    return
  }

  router.replace({ query: { code } })
  fetchStatus(code)
}

function onCodeInput() {
  if (error.value) error.value = null
  codeInput.value = codeInput.value.toUpperCase()
}
</script>

<template>
  <div class="min-h-screen bg-limestone pt-24 pb-16">
    <div class="max-w-xl mx-auto px-4 sm:px-6">
      <div v-motion :initial="{ opacity: 0, y: 30 }" :visible="{ opacity: 1, y: 0 }" class="text-center">
        <span class="text-canyon text-xs font-mono uppercase tracking-widest">Status</span>
        <h1 class="text-3xl lg:text-4xl font-display font-bold text-forest mt-2">Cek Status Pendaftaran</h1>
        <p class="text-granite/60 font-body mt-2 mb-8">
          Masukkan kode pendaftaran untuk mengecek status.
        </p>
      </div>

      <!-- Form input kode (tampil kalau belum ada hasil) -->
      <div v-if="!result" v-motion :initial="{ opacity: 0, y: 20 }" :visible="{ opacity: 1, y: 0, transition: { delay: 100 } }">
        <form @submit.prevent="handleSubmit" class="bg-white rounded-2xl shadow-sm p-6 sm:p-8">
          <label class="block text-sm font-body font-semibold text-forest mb-2">
            Kode Pendaftaran
          </label>
          <div class="flex gap-3">
            <input
              v-model="codeInput"
              type="text"
              placeholder="HICFEST26-XXXXXX"
              class="flex-1 px-4 py-3 rounded-lg border border-granite/20 font-body text-sm outline-none focus:border-canyon focus:ring-1 focus:ring-canyon/30 transition-colors duration-200 uppercase tracking-wider font-mono"
              maxlength="16"
              @input="onCodeInput"
            />
            <button
              type="submit"
              :disabled="loading"
              class="bg-canyon hover:bg-canyon/90 disabled:bg-canyon/50 text-white font-body font-semibold py-3 px-5 rounded-lg transition-all duration-200 flex items-center gap-2"
            >
              <template v-if="loading">
                <svg class="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              </template>
              <span v-else>Cari</span>
            </button>
          </div>

          <!-- Error message -->
          <div
            v-if="error?.type === 'not_found' || error?.type === 'error' || error?.type === 'network' || error?.type === 'validation'"
            class="mt-4 p-3 rounded-lg text-sm font-body"
            :class="error.type === 'network' ? 'bg-amber-50 border border-amber-200 text-amber-700' : 'bg-red-50 border border-red-200 text-red-600'"
          >
            {{ error.message }}
          </div>

          <!-- Loading skeleton -->
          <div v-if="loading" class="mt-6 space-y-3">
            <div class="h-4 bg-granite/10 rounded animate-pulse w-3/4"></div>
            <div class="h-4 bg-granite/10 rounded animate-pulse w-1/2"></div>
            <div class="h-4 bg-granite/10 rounded animate-pulse w-2/3"></div>
          </div>
        </form>
      </div>

      <!-- Hasil status (pakai Transition) -->
      <div v-else>
        <Transition name="fade-slide" mode="out-in">
          <StatusResultCard
            :key="result.registration_code"
            :status="result.status"
            :data="result"
          />
        </Transition>

        <div class="text-center mt-6">
          <button
            @click="result = null; error = null; codeInput = ''; router.replace({ query: {} })"
            class="text-granite/50 hover:text-granite font-body text-sm transition-colors"
          >
            ← Cek kode lain
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.3s ease;
}
.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
