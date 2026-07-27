<script setup>
import ButtonPrimary from './ButtonPrimary.vue'
import SectionShell from '../layout/SectionShell.vue'
</script>

<template>
  <SectionShell class="bg-forest text-center">
    <div v-motion :initial="{ opacity: 0, y: 30 }" :visible="{ opacity: 1, y: 0 }">
      <h2 class="text-3xl lg:text-5xl font-display font-bold text-white">
        Siap Menaklukkan Vertikal?
      </h2>
      <p class="text-white/60 font-body mt-4 max-w-xl mx-auto">
        Daftarkan dirimu sekarang dan jadi bagian dari sejarah panjat tebing
        internasional di Lembah Harau.
      </p>
      <div class="mt-8">
        <ButtonPrimary to="/daftar">Daftar Sekarang</ButtonPrimary>
      </div>
    </div>
  </SectionShell>
</template>
