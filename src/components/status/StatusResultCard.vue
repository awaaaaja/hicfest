<script setup>
import { computed } from 'vue'
import { CheckCircleIcon, ClockIcon, XCircleIcon } from '@heroicons/vue/24/solid'
import { ArrowTopRightOnSquareIcon } from '@heroicons/vue/24/outline'
import { useReducedMotion } from '../../composables/useReducedMotion.js'

const props = defineProps({
  status: { type: String, default: null },
  data: { type: Object, default: null },
})

const { prefersReducedMotion } = useReducedMotion()

const config = computed(() => {
  switch (props.status) {
    case 'paid':
      return {
        icon: 'checkmark',
        color: 'text-green-600',
        bg: 'bg-green-50 border-green-200',
        title: 'Pendaftaran Terkonfirmasi!',
        message: 'Pendaftaran kamu terkonfirmasi. Selamat bertanding di HICFEST 2026!',
        action: null,
        celebratory: true,
      }
    case 'pending':
      return {
        icon: 'clock',
        color: 'text-amber-600',
        bg: 'bg-amber-50 border-amber-200',
        title: 'Menunggu Pembayaran',
        message: 'Invoice pembayaran masih menunggu. Lanjutkan pembayaran untuk mengkonfirmasi pendaftaran.',
        action: { label: 'Lanjutkan Pembayaran', url: props.data?.xendit_invoice_url, external: true },
        celebratory: false,
      }
    case 'expired':
      return {
        icon: 'cross',
        color: 'text-red-600',
        bg: 'bg-red-50 border-red-200',
        title: 'Invoice Kedaluwarsa',
        message: 'Waktu pembayaran telah habis. Silakan daftar ulang untuk membuat invoice baru.',
        action: { label: 'Daftar Ulang', url: '/daftar', external: false },
        celebratory: false,
      }
    case 'failed':
      return {
        icon: 'cross',
        color: 'text-red-600',
        bg: 'bg-red-50 border-red-200',
        title: 'Pembayaran Gagal',
        message: 'Terjadi kegagalan saat memproses pembayaran. Silakan daftar ulang.',
        action: { label: 'Daftar Ulang', url: '/daftar', external: false },
        celebratory: false,
      }
    case 'cancelled':
      return {
        icon: 'cross',
        color: 'text-red-600',
        bg: 'bg-red-50 border-red-200',
        title: 'Pendaftaran Dibatalkan',
        message: 'Pendaftaran kamu telah dibatalkan. Silakan daftar ulang jika masih berminat.',
        action: { label: 'Daftar Ulang', url: '/daftar', external: false },
        celebratory: false,
      }
    default:
      return {
        icon: 'question',
        color: 'text-granite',
        bg: 'bg-limestone border-granite/10',
        title: 'Status Tidak Diketahui',
        message: '',
        action: null,
        celebratory: false,
      }
  }
})
</script>

<template>
  <div
    v-if="status && data"
    :class="['rounded-2xl border p-8 text-center', config.bg]"
  >
    <!-- Ikon -->
    <div
      v-motion
      :initial="{ opacity: 0, scale: 0.5 }"
      :visible="{
        opacity: 1,
        scale: 1,
        ...(config.celebratory && !prefersReducedMotion ? { rotate: [0, -5, 5, 0] } : {}),
        transition: { duration: 300 },
      }"
    >
      <!-- Checkmark (paid) -->
      <CheckCircleIcon v-if="config.icon === 'checkmark'" class="w-16 h-16 mx-auto text-green-500" />
      <!-- Clock (pending) -->
      <ClockIcon v-else-if="config.icon === 'clock'" class="w-16 h-16 mx-auto text-amber-500" />
      <!-- Cross (expired/failed/cancelled) -->
      <XCircleIcon v-else class="w-16 h-16 mx-auto text-red-400" />
    </div>

    <h2 :class="['text-2xl font-display font-bold mt-4', config.color]">
      {{ config.title }}
    </h2>
    <p v-if="config.message" class="text-granite/60 font-body mt-2 max-w-md mx-auto text-sm">
      <template v-if="props.status === 'paid'">
        Pendaftaran kamu terkonfirmasi. Selamat bertanding di <span class="font-display">HICFEST 2026</span>!
      </template>
      <template v-else>
        {{ config.message }}
      </template>
    </p>

    <!-- Ringkasan data (tampil di semua status) -->
    <div class="mt-6 text-left max-w-xs mx-auto space-y-2 text-sm font-body">
      <div class="flex justify-between">
        <span class="text-granite/50">Kode</span>
        <span class="text-forest font-mono font-semibold">{{ data.registration_code }}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-granite/50">Nama</span>
        <span class="text-forest">{{ data.full_name }}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-granite/50">Kategori</span>
        <span class="text-forest capitalize">{{ data.category.replace(/_/g, ' ') }}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-granite/50">Tanggal Daftar</span>
        <span class="text-forest">{{ Intl.DateTimeFormat('id-ID', { dateStyle: 'medium' }).format(new Date(data.created_at)) }}</span>
      </div>
    </div>

    <!-- Tombol aksi -->
    <div v-if="config.action" class="mt-8">
      <a
        v-if="config.action.external"
        :href="config.action.url"
        target="_blank"
        class="inline-flex items-center gap-2 bg-canyon hover:bg-canyon/90 text-white font-body font-semibold py-3 px-6 rounded-lg transition-all duration-200"
        :class="!prefersReducedMotion ? 'hover:scale-[1.03] active:scale-[0.98]' : ''"
      >
        {{ config.action.label }}
        <ArrowTopRightOnSquareIcon class="w-4 h-4" />
      </a>
      <router-link
        v-else
        :to="config.action.url"
        class="inline-flex items-center gap-2 bg-canyon hover:bg-canyon/90 text-white font-body font-semibold py-3 px-6 rounded-lg transition-all duration-200"
        :class="!prefersReducedMotion ? 'hover:scale-[1.03] active:scale-[0.98]' : ''"
      >
        {{ config.action.label }}
      </router-link>
    </div>
  </div>
</template>
