<script setup>
import { useSiteMedia } from '../../composables/useSiteMedia.js'
import { useReducedMotion } from '../../composables/useReducedMotion.js'
import { verticalWarriorCategories } from '../../constants/homeContent.js'
import ButtonPrimary from './ButtonPrimary.vue'
import SectionShell from '../layout/SectionShell.vue'

const { url, alt } = useSiteMedia('vertical_warrior_poster')
const { prefersReducedMotion } = useReducedMotion()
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

        <div class="space-y-3 mt-8">
          <div
            v-for="cat in verticalWarriorCategories"
            :key="cat"
            class="flex items-center gap-3"
          >
            <span class="w-2 h-2 rounded-full bg-canyon"></span>
            <span class="font-body text-white/80">{{ cat }}</span>
          </div>
        </div>

        <div
          class="inline-flex items-center gap-3 mt-8 px-5 py-3 bg-canyon/20 rounded-xl border border-canyon/30"
          :class="!prefersReducedMotion ? 'animate-pulse-soft' : ''"
        >
          <span class="text-gold font-mono text-2xl font-bold">$5,000</span>
          <span class="text-white/60 text-sm font-body">Total Hadiah</span>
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
