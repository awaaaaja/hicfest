<script setup>
import { ref, computed } from 'vue'
import { useRegistrationFees } from '../composables/useRegistrationFees.js'
import { useReducedMotion } from '../composables/useReducedMotion.js'

const { prefersReducedMotion } = useReducedMotion()
const { fees, loading: feesLoading, error: feesError, formatFee } = useRegistrationFees()

const form = ref({
  full_name: '',
  email: '',
  phone: '',
  city: '',
  category: '',
  emergency_contact: '',
  agree: false,
})

const errors = ref({})
const submitting = ref(false)
const submitError = ref(null)
const selectedFee = computed(() => {
  if (!form.value.category) return null
  return fees.value[form.value.category]
})

function validate() {
  const errs = {}
  if (!form.value.full_name.trim() || form.value.full_name.length > 100) {
    errs.full_name = 'Nama lengkap wajib diisi (maks. 100 karakter)'
  }
  if (!form.value.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errs.email = 'Format email tidak valid'
  }
  const phoneClean = form.value.phone.replace(/[\s-]/g, '')
  if (!phoneClean || !/^\+?\d{9,15}$/.test(phoneClean)) {
    errs.phone = 'Nomor HP tidak valid (9–15 digit)'
  }
  if (!form.value.city.trim()) {
    errs.city = 'Kota asal wajib diisi'
  }
  if (!form.value.category) {
    errs.category = 'Pilih kategori kompetisi'
  }
  if (!form.value.emergency_contact.trim()) {
    errs.emergency_contact = 'Kontak darurat wajib diisi'
  }
  if (!form.value.agree) {
    errs.agree = 'Anda harus menyetujui syarat & ketentuan'
  }
  errors.value = errs
  return Object.keys(errs).length === 0
}

function clearError(field) {
  const newErrors = { ...errors.value }
  delete newErrors[field]
  errors.value = newErrors
}

async function handleSubmit() {
  submitError.value = null

  if (!validate()) return

  submitting.value = true

  try {
    const res = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-invoice`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: form.value.full_name.trim(),
          email: form.value.email.trim(),
          phone: form.value.phone.trim(),
          city: form.value.city.trim(),
          category: form.value.category,
          emergency_contact: form.value.emergency_contact.trim(),
        }),
      }
    )

    const data = await res.json()

    if (!res.ok) {
      submitError.value = data.error || 'Gagal mendaftar, silakan coba lagi'
      return
    }

    if (data.invoice_url) {
      window.location.href = data.invoice_url
    } else {
      // Xendit belum dikonfigurasi (dev mode) — redirect langsung ke status
      window.location.href = `/status?code=${data.registration_code}`
    }
  } catch {
    submitError.value = 'Gagal terhubung ke server, periksa koneksi internet Anda'
  } finally {
    submitting.value = false
  }
}

const categories = [
  { value: 'bouldering', label: 'Bouldering' },
  { value: 'ascending_the_rock', label: 'Ascending on the Rock' },
  { value: 'speed_on_the_rock', label: 'Speed on the Rock' },
  { value: 'fun_competition', label: 'Fun Competition' },
]

const selectArrowSvg = 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2716%27 height=%2716%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%234A4F45%27 stroke-width=%272%27%3E%3Cpath d=%27M6 9l6 6 6-6%27/%3E%3C/svg%3E'
const selectStyle = {
  backgroundImage: `url("${selectArrowSvg}")`,
  backgroundPosition: 'right 12px center',
  backgroundRepeat: 'no-repeat',
  backgroundSize: '16px',
  paddingRight: '40px',
}
</script>

<template>
  <div class="min-h-screen bg-limestone pt-24 pb-16">
    <div class="max-w-2xl mx-auto px-4 sm:px-6">
      <div v-motion :initial="{ opacity: 0, y: 30 }" :visible="{ opacity: 1, y: 0 }">
        <span class="text-canyon text-xs font-mono uppercase tracking-widest">Pendaftaran</span>
        <h1 class="text-3xl lg:text-4xl font-display font-bold text-forest mt-2">Daftar Kompetisi</h1>
        <p class="text-granite/60 font-body mt-2 mb-8">
          Isi data diri dan pilih kategori kompetisi HICFEST 2026.
        </p>
      </div>

      <form
        @submit.prevent="handleSubmit"
        class="bg-white rounded-2xl shadow-sm p-6 sm:p-8 space-y-6"
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :visible="{ opacity: 1, y: 0, transition: { delay: 100 } }"
      >
        <!-- Nama Lengkap -->
        <div>
          <label class="block text-sm font-body font-semibold text-forest mb-1">
            Nama Lengkap <span class="text-canyon">*</span>
          </label>
          <input
            v-model="form.full_name"
            type="text"
            maxlength="100"
            :class="[
              'w-full px-4 py-3 rounded-lg border font-body text-sm transition-colors duration-200 outline-none',
              errors.full_name ? 'border-red-400 bg-red-50' : 'border-granite/20 bg-white focus:border-canyon focus:ring-1 focus:ring-canyon/30',
            ]"
            placeholder="Nama lengkap sesuai KTP"
            @input="clearError('full_name')"
          />
          <p v-if="errors.full_name" class="text-red-500 text-xs mt-1 font-body">{{ errors.full_name }}</p>
        </div>

        <!-- Email -->
        <div>
          <label class="block text-sm font-body font-semibold text-forest mb-1">
            Email <span class="text-canyon">*</span>
          </label>
          <input
            v-model="form.email"
            type="email"
            :class="[
              'w-full px-4 py-3 rounded-lg border font-body text-sm transition-colors duration-200 outline-none',
              errors.email ? 'border-red-400 bg-red-50' : 'border-granite/20 bg-white focus:border-canyon focus:ring-1 focus:ring-canyon/30',
            ]"
            placeholder="email@contoh.com"
            @input="clearError('email')"
          />
          <p v-if="errors.email" class="text-red-500 text-xs mt-1 font-body">{{ errors.email }}</p>
        </div>

        <!-- No HP -->
        <div>
          <label class="block text-sm font-body font-semibold text-forest mb-1">
            No. HP / WhatsApp <span class="text-canyon">*</span>
          </label>
          <input
            v-model="form.phone"
            type="tel"
            :class="[
              'w-full px-4 py-3 rounded-lg border font-body text-sm transition-colors duration-200 outline-none',
              errors.phone ? 'border-red-400 bg-red-50' : 'border-granite/20 bg-white focus:border-canyon focus:ring-1 focus:ring-canyon/30',
            ]"
            placeholder="0812xxxxxxxx atau +62812xxxxxxxx"
            @input="clearError('phone')"
          />
          <p v-if="errors.phone" class="text-red-500 text-xs mt-1 font-body">{{ errors.phone }}</p>
        </div>

        <!-- Kota Asal -->
        <div>
          <label class="block text-sm font-body font-semibold text-forest mb-1">
            Kota Asal <span class="text-canyon">*</span>
          </label>
          <input
            v-model="form.city"
            type="text"
            :class="[
              'w-full px-4 py-3 rounded-lg border font-body text-sm transition-colors duration-200 outline-none',
              errors.city ? 'border-red-400 bg-red-50' : 'border-granite/20 bg-white focus:border-canyon focus:ring-1 focus:ring-canyon/30',
            ]"
            placeholder="Kota / Kabupaten asal"
            @input="clearError('city')"
          />
          <p v-if="errors.city" class="text-red-500 text-xs mt-1 font-body">{{ errors.city }}</p>
        </div>

        <!-- Kategori -->
        <div>
          <label class="block text-sm font-body font-semibold text-forest mb-1">
            Kategori Kompetisi <span class="text-canyon">*</span>
          </label>
          <select
            v-model="form.category"
            :class="[
              'w-full px-4 py-3 rounded-lg border font-body text-sm transition-colors duration-200 outline-none appearance-none',
              errors.category ? 'border-red-400 bg-red-50' : 'border-granite/20 bg-white focus:border-canyon focus:ring-1 focus:ring-canyon/30',
            ]"
            :style="selectStyle"
            @change="clearError('category')"
          >
            <option value="" disabled>Pilih kategori</option>
            <option v-for="cat in categories" :key="cat.value" :value="cat.value">
              {{ cat.label }}
            </option>
          </select>
          <p v-if="errors.category" class="text-red-500 text-xs mt-1 font-body">{{ errors.category }}</p>

          <!-- Nominal fee (muncul setelah kategori dipilih) -->
          <div v-if="form.category" v-motion :initial="{ opacity: 0, y: -10 }" :visible="{ opacity: 1, y: 0 }">
            <div v-if="feesLoading" class="mt-2 h-6 bg-granite/10 rounded animate-pulse w-32"></div>
            <div v-else-if="feesError" class="mt-2 text-granite/50 text-xs font-body">
              Nominal akan dikonfirmasi setelah pendaftaran
            </div>
            <div v-else class="mt-2 inline-flex items-center gap-2 px-3 py-1.5 bg-forest/5 rounded-lg">
              <span class="text-forest font-mono font-bold text-sm">{{ formatFee(selectedFee) }}</span>
              <span class="text-granite/50 text-xs font-body">biaya pendaftaran</span>
            </div>
          </div>
        </div>

        <!-- Kontak Darurat -->
        <div>
          <label class="block text-sm font-body font-semibold text-forest mb-1">
            Kontak Darurat (nama + no. HP) <span class="text-canyon">*</span>
          </label>
          <input
            v-model="form.emergency_contact"
            type="text"
            :class="[
              'w-full px-4 py-3 rounded-lg border font-body text-sm transition-colors duration-200 outline-none',
              errors.emergency_contact ? 'border-red-400 bg-red-50' : 'border-granite/20 bg-white focus:border-canyon focus:ring-1 focus:ring-canyon/30',
            ]"
            placeholder="Nama kontak darurat · No. HP"
            @input="clearError('emergency_contact')"
          />
          <p v-if="errors.emergency_contact" class="text-red-500 text-xs mt-1 font-body">{{ errors.emergency_contact }}</p>
        </div>

        <!-- Checkbox Persetujuan -->
        <div>
          <label class="flex items-start gap-3 cursor-pointer" @click="clearError('agree')">
            <input
              v-model="form.agree"
              type="checkbox"
              class="mt-0.5 w-4 h-4 rounded border-granite/30 text-canyon focus:ring-canyon/30"
            />
            <span class="text-sm font-body text-granite/70 leading-relaxed">
              Saya menyetujui syarat & ketentuan pendaftaran dan keselamatan
              <span class="text-canyon">*</span>
            </span>
          </label>
          <p v-if="errors.agree" class="text-red-500 text-xs mt-1 font-body ml-7">{{ errors.agree }}</p>
        </div>

        <!-- Error message -->
        <div
          v-if="submitError"
          class="p-4 bg-red-50 border border-red-200 rounded-lg"
        >
          <p class="text-red-600 text-sm font-body">{{ submitError }}</p>
        </div>

        <!-- Submit button -->
        <button
          type="submit"
          :disabled="submitting"
          class="w-full bg-canyon hover:bg-canyon/90 disabled:bg-canyon/50 text-white font-body font-semibold py-3.5 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
          :class="[!prefersReducedMotion && !submitting ? 'hover:scale-[1.02] active:scale-[0.98]' : '']"
        >
          <template v-if="submitting">
            <svg class="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            <span>Memproses pendaftaran…</span>
          </template>
          <template v-else>
            Daftar Sekarang
          </template>
        </button>
      </form>
    </div>
  </div>
</template>
