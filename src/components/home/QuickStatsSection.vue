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
  const num = prefix === '$' ? val : val
  const formatted = Intl.NumberFormat('id-ID').format(num)
  return `${prefix}${formatted}${suffix}`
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
          ease: 'power2.out',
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
  <SectionShell class="bg-forest -mt-16 relative z-20">
    <div ref="sectionRef" class="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
      <div
        v-for="(item, i) in statsData"
        :key="item.label"
        class="text-white"
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :visible="{ opacity: 1, y: 0, transition: { delay: i * 100 } }"
      >
        <div class="text-3xl sm:text-4xl lg:text-5xl font-mono font-bold text-canyon">
          {{ formatValue(item, displayValues[i]) }}
        </div>
        <div class="text-white/60 text-sm font-body mt-2">{{ item.label }}</div>
      </div>
    </div>
  </SectionShell>
</template>
