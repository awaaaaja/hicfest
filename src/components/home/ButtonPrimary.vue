<script setup>
import { useReducedMotion } from '../../composables/useReducedMotion.js'

defineProps({
  to: { type: String, default: '' },
  href: { type: String, default: '' },
  variant: { type: String, default: 'primary' },
})

const { prefersReducedMotion } = useReducedMotion()
</script>

<template>
  <component
    :is="to ? 'router-link' : 'a'"
    v-bind="to ? { to } : { href }"
    :class="[
      'group inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg font-body font-semibold text-sm transition-all duration-300',
      variant === 'primary'
        ? 'bg-canyon text-white hover:bg-canyon-600 hover:shadow-glow-canyon'
        : 'border-2 border-white/30 text-white hover:border-white hover:bg-white/10',
      !prefersReducedMotion ? 'active:scale-[0.97]' : '',
    ]"
  >
    <slot />
    <svg
      class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
      fill="none" viewBox="0 0 24 24" stroke="currentColor"
      stroke-width="2.5"
    >
      <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/>
    </svg>
  </component>
</template>
