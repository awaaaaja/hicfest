<script setup>
import { flightRoutes, transportOptions } from '../../constants/homeContent.js'
import SectionShell from '../layout/SectionShell.vue'

const transportIcons = {
  car: 'M8 7h8m-8 0a1 1 0 00-1 1v3m1-4V5a1 1 0 011-1h4a1 1 0 011 1v3m-6 6a2 2 0 100 4 2 2 0 000-4zm8 0a2 2 0 100 4 2 2 0 000-4z',
  taxi: 'M5 12l-2 4m0 0l6 2m-6-2h14m-14 0l2 4m0 0l6 2m-6-2L9 8m6 4l2-4m0 0l-6-2m6 2l-2 4m0 0l-6-2m6 2l6 2m-6-2l6-2M5 16h14m0 0l2-4m-2 4l-6 2',
  bus: 'M8 7h8m-8 0a1 1 0 00-1 1v1m1-3h8a1 1 0 011 1v1m-9 0h8a1 1 0 011 1v5a1 1 0 01-1 1H7a1 1 0 01-1-1V9a1 1 0 011-1zm0 6a1 1 0 100 2 1 1 0 000-2zm8 0a1 1 0 100 2 1 1 0 000-2zm-4-6V5a1 1 0 00-1-1H9a1 1 0 00-1 1v2',
}

const tips = [
  'Booking penerbangan lebih awal untuk harga terbaik',
  'Siapkan uang tunai, sebagian transport lokal belum menerima kartu',
]
</script>

<template>
  <SectionShell
    id="cara-menuju-harau"
    eyebrow="INFO PERJALANAN"
    class="bg-surface-warm"
  >
    <h2 class="text-3xl lg:text-5xl font-display font-bold text-forest mb-4 leading-tight">
      Cara Menuju Harau
    </h2>
    <p class="text-granite/60 font-body mb-10 lg:mb-12 max-w-3xl text-base lg:text-lg">
      Terbang ke Minangkabau International Airport (BIM) Padang, lanjut darat &plusmn;110 km / 2.5&ndash;3 jam ke Lembah Harau.
    </p>

    <!-- Flight routes -->
    <div class="mb-12 lg:mb-16">
      <h3 class="font-display font-semibold text-lg lg:text-xl text-forest mb-5">
        Rute Penerbangan ke BIM
      </h3>
      <div class="overflow-x-auto -mx-4 sm:-mx-6 lg:mx-0">
        <div class="inline-block min-w-full px-4 sm:px-6 lg:px-0">
          <table class="w-full text-sm lg:text-base">
            <thead>
              <tr class="border-b border-granite/10">
                <th class="text-left py-3 pr-4 font-mono text-xs uppercase tracking-widest text-granite/40 font-medium">Kota Asal</th>
                <th class="text-left py-3 pr-4 font-mono text-xs uppercase tracking-widest text-granite/40 font-medium">Durasi</th>
                <th class="text-left py-3 pr-4 font-mono text-xs uppercase tracking-widest text-granite/40 font-medium">Maskapai</th>
                <th class="text-left py-3 font-mono text-xs uppercase tracking-widest text-granite/40 font-medium">Keterangan</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(route, i) in flightRoutes"
                :key="route.city"
                v-motion
                :initial="{ opacity: 0, y: 16 }"
                :visible="{ opacity: 1, y: 0, transition: { delay: i * 80 } }"
                class="border-b border-granite/5 hover:bg-white/40 transition-colors"
              >
                <td class="py-3.5 pr-4 text-forest font-medium">{{ route.city }}</td>
                <td class="py-3.5 pr-4 text-granite/70 font-mono text-sm">{{ route.duration }}</td>
                <td class="py-3.5 pr-4 text-granite/60 text-sm">{{ route.airlines }}</td>
                <td class="py-3.5 text-granite/50 text-sm">{{ route.note }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Ground transport -->
    <div>
      <h3 class="font-display font-semibold text-lg lg:text-xl text-forest mb-5">
        Opsi Transport Darat
      </h3>
      <div class="grid sm:grid-cols-3 gap-4 lg:gap-5">
        <div
          v-for="(opt, i) in transportOptions"
          :key="opt.mode"
          v-motion
          :initial="{ opacity: 0, y: 20 }"
          :visible="{ opacity: 1, y: 0, transition: { delay: i * 100 } }"
          class="bg-white/70 backdrop-blur-sm border border-granite/5 rounded-xl p-5 lg:p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-500"
        >
          <div class="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center mb-4">
            <svg class="w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" :d="transportIcons[opt.icon]" />
            </svg>
          </div>
          <h4 class="font-display font-semibold text-forest text-base">{{ opt.mode }}</h4>
          <p class="text-granite/60 text-sm font-body mt-1">{{ opt.duration }}</p>
          <p class="text-granite/40 text-xs font-body mt-1.5">{{ opt.detail }}</p>
        </div>
      </div>
    </div>

    <!-- Tips -->
    <div class="mt-10 flex flex-wrap gap-3">
      <div
        v-for="(tip, i) in tips"
        :key="i"
        v-motion
        :initial="{ opacity: 0, scale: 0.95 }"
        :visible="{ opacity: 1, scale: 1, transition: { delay: i * 100 } }"
        class="inline-flex items-center gap-2 px-4 py-2.5 bg-white/60 backdrop-blur-sm rounded-lg border border-granite/5 text-granite/60 text-sm font-body"
      >
        <svg class="w-4 h-4 text-canyon shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        {{ tip }}
      </div>
    </div>
  </SectionShell>
</template>
