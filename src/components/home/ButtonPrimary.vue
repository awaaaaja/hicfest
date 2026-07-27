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
      'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-body font-semibold text-sm transition-all duration-200',
      variant === 'primary' ? 'bg-canyon text-white hover:bg-canyon/90' : 'border-2 border-white text-white hover:bg-white/10',
      !prefersReducedMotion ? 'hover:scale-[1.03] active:scale-[0.98]' : '',
    ]"
  >
    <slot />
  </component>
</template>
