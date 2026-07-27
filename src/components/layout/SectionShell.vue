<script setup>
defineProps({
  eyebrow: {
    type: String,
    default: '',
  },
  id: {
    type: String,
    default: '',
  },
  className: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <section :id="id" :class="['py-16 lg:py-24', className]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div v-if="eyebrow" class="flex items-center gap-3 mb-2">
        <span class="text-canyon text-xs font-mono uppercase tracking-widest">{{ eyebrow }}</span>
        <span class="h-px flex-1 bg-granite/20"></span>
      </div>
      <slot />
    </div>
  </section>
</template>
