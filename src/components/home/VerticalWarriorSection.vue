<script setup>
import { useSiteMedia } from '../../composables/useSiteMedia.js'
import { useReducedMotion } from '../../composables/useReducedMotion.js'
import { verticalWarriorCategories } from '../../constants/homeContent.js'
import ButtonPrimary from './ButtonPrimary.vue'
import SectionShell from '../layout/SectionShell.vue'

const { url, alt } = useSiteMedia('vertical_warrior_poster')
const { prefersReducedMotion } = useReducedMotion()

const categoryIcons = [
  'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  'M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122',
  'M13 10V3L4 14h7v7l9-11h-7z',
  'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z',
]
</script>

<template>
  <SectionShell id="kompetisi" class="bg-forest text-white" eyebrow="Kompetisi Utama">
    <div class="grid lg:grid-cols-2 gap-12 items-center">
      <div v-motion :initial="{ opacity: 0, x: -40 }" :visible="{ opacity: 1, x: 0 }">
        <span class="font-mono text-canyon text-xs uppercase tracking-widest">Flagship Event</span>
        <h2 class="text-3xl lg:text-5xl font-display font-bold mt-3 leading-tight">
          Vertical Warrior
        </h2>
        <p class="text-white/50 text-lg font-display italic mt-2">"Conquer the height. Become the legend."</p>

        <div class="space-y-4 mt-8">
          <div
            v-for="(cat, i) in verticalWarriorCategories"
            :key="cat"
            class="flex items-center gap-4"
          >
            <svg class="w-5 h-5 flex-shrink-0 text-canyon/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" :d="categoryIcons[i]"/>
            </svg>
            <span class="font-body text-white/80">{{ cat }}</span>
          </div>
        </div>

        <div
          class="inline-flex items-center gap-3 mt-8 px-6 py-4 bg-gold rounded-xl shadow-lg"
          :class="!prefersReducedMotion ? 'animate-pulse-soft' : ''"
        >
          <span class="text-forest font-mono text-2xl font-bold">$5,000</span>
          <span class="text-forest/70 text-sm font-body font-semibold">Total Hadiah</span>
        </div>

        <div class="mt-8">
          <ButtonPrimary to="/daftar">Daftar Sekarang</ButtonPrimary>
        </div>
      </div>

      <div v-motion :initial="{ opacity: 0, x: 40 }" :visible="{ opacity: 1, x: 0 }" class="relative">
        <img :src="url" :alt="alt" class="w-full max-w-md mx-auto rounded-2xl shadow-2xl" />
      </div>
    </div>
  </SectionShell>
</template>

<style scoped>
@keyframes pulse-soft {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.85; transform: scale(1.02); }
}
.animate-pulse-soft {
  animation: pulse-soft 3s ease-in-out infinite;
}
</style>
