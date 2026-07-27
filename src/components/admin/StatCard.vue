<script setup>
import { ref, watch, onMounted } from 'vue'
import { useReducedMotion } from '../../composables/useReducedMotion.js'

const props = defineProps({
  label: { type: String, required: true },
  value: { type: Number, default: 0 },
  prefix: { type: String, default: '' },
  suffix: { type: String, default: '' },
  format: { type: String, default: '' },
  icon: { type: Object, default: null },
  loading: { type: Boolean, default: false },
})

const { prefersReducedMotion } = useReducedMotion()
const displayValue = ref(0)
const animated = ref(false)

watch(() => props.value, (newVal) => {
  if (prefersReducedMotion.value) {
    displayValue.value = newVal
    return
  }
  animated.value = true
  const start = displayValue.value
  const duration = 600
  const startTime = performance.now()
  function tick(now) {
    const elapsed = now - startTime
    const progress = Math.min(elapsed / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)
    displayValue.value = Math.round(start + (newVal - start) * eased)
    if (progress < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}, { immediate: true })

function formatted(val) {
  if (props.format === 'currency') {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val)
  }
  const num = new Intl.NumberFormat('id-ID').format(val)
  return `${props.prefix}${num}${props.suffix}`
}
</script>

<template>
  <div v-motion :initial="{ opacity: 0, y: 20 }" :visible="{ opacity: 1, y: 0 }" class="bg-white rounded-xl border border-granite/10 p-5">
    <div class="flex items-start justify-between">
      <div class="flex-1 min-w-0">
        <p class="text-granite/50 text-xs font-mono uppercase tracking-wider">{{ label }}</p>
        <div v-if="loading" class="mt-2 h-8 w-24 bg-granite/10 rounded animate-pulse"></div>
        <p v-else class="mt-1 text-2xl font-display font-bold text-forest truncate">
          {{ formatted(displayValue) }}
        </p>
      </div>
      <div v-if="icon" class="w-10 h-10 rounded-lg bg-forest/5 flex items-center justify-center flex-shrink-0">
        <component :is="icon" class="w-5 h-5 text-forest/60" />
      </div>
    </div>
  </div>
</template>
