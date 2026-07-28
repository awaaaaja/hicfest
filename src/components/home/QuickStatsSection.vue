<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useReducedMotion } from '../../composables/useReducedMotion.js'
import { statsData } from '../../constants/homeContent.js'
import SectionShell from '../layout/SectionShell.vue'

const { prefersReducedMotion } = useReducedMotion()
const sectionRef = ref(null)
let trigger = null

const displayValues = ref(statsData.map(() => 0))

function formatValue(item, val) {
  const prefix = item.prefix || ''
  const suffix = item.suffix || ''
  const formatted = Intl.NumberFormat('id-ID').format(val)
  return `${prefix}${formatted}${suffix}`
}

function statIcon(index) {
  const icons = [
    'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
    'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  ]
  return icons[index] || icons[0]
}

onMounted(async () => {
  if (!sectionRef.value) return

  if (prefersReducedMotion.value) {
    displayValues.value = statsData.map(s => s.value)
    return
  }

  const { default: gsap } = await import('gsap')
  const { ScrollTrigger } = await import('gsap/ScrollTrigger')

  trigger = ScrollTrigger.create({
    trigger: sectionRef.value,
    start: 'top 80%',
    once: true,
    onEnter: () => {
      statsData.forEach((item, i) => {
        gsap.to(displayValues.value, {
          [i]: item.value,
          duration: 2,
          ease: 'power3.out',
          onUpdate: () => {
            displayValues.value = [...displayValues.value]
          },
        })
      })
    },
  })
})

onUnmounted(() => {
  trigger?.kill()
})
</script>

<template>
  <SectionShell class="bg-gradient-to-b from-forest via-forest-700 to-forest-800 -mt-16 relative z-20 pb-20 lg:pb-24">
    <div ref="sectionRef" class="grid grid-cols-2 lg:grid-cols-4 gap-y-10 lg:gap-0">
      <div
        v-for="(item, i) in statsData"
        :key="item.label"
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :visible="{ opacity: 1, y: 0, transition: { delay: i * 100 } }"
        class="relative text-center px-4"
      >
        <div v-if="i > 0" class="hidden lg:block absolute left-0 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent"></div>
        <div v-if="i > 0" class="block lg:hidden absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent"></div>
        <svg class="w-8 h-8 mx-auto mb-3 text-canyon/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
          <path stroke-linecap="round" stroke-linejoin="round" :d="statIcon(i)"/>
        </svg>
        <div class="text-3xl sm:text-4xl lg:text-5xl font-mono font-bold text-canyon">
          {{ formatValue(item, displayValues[i]) }}
        </div>
        <div class="text-white/50 text-sm font-body mt-2">{{ item.label }}</div>
      </div>
    </div>
  </SectionShell>
</template>
