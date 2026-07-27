<script setup>
import SectionShell from '../layout/SectionShell.vue'
</script>

<template>
  <SectionShell class="bg-white" eyebrow="Tentang HICFEST">
    <div class="max-w-3xl mx-auto text-center" v-motion :initial="{ opacity: 0, y: 30 }" :visible="{ opacity: 1, y: 0 }">
      <h2 class="text-3xl lg:text-4xl font-display font-bold text-forest">
        Harau International Climbing Festival
      </h2>
      <p class="text-granite/70 font-body mt-6 leading-relaxed text-base lg:text-lg">
        Festival olahraga, wisata minat khusus, budaya, dan ekonomi kreatif yang
        menyatukan panjat tebing internasional dengan promosi pariwisata Sumatera
        Barat dan budaya Minangkabau.
      </p>
      <p class="text-granite/60 font-body mt-4 text-sm">
        3–7 November 2026 · Lembah Harau, Kab. Lima Puluh Kota, Sumatera Barat
      </p>
    </div>
  </SectionShell>
</template>
