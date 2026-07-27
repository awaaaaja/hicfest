<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  id: { type: String, default: '' },
  className: { type: String, default: '' },
})
</script>

<template>
  <section :id="id" :class="['relative py-20 lg:py-28', className]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div v-if="eyebrow" class="flex items-center gap-4 mb-3">
        <span class="text-canyon text-[10px] font-mono uppercase tracking-[0.2em]">{{ eyebrow }}</span>
        <span class="h-px flex-1 bg-gradient-to-r from-canyon/40 to-transparent"></span>
      </div>
      <slot />
    </div>
  </section>
</template>
