<script setup>
import { useSiteMedia } from '../../composables/useSiteMedia.js'
import SectionShell from '../layout/SectionShell.vue'

const { url, alt } = useSiteMedia('about_harau_image')

const points = [
  { title: 'Flawless Rock', desc: 'Jalur granit untuk semua disiplin panjat' },
  { title: 'Natural Beauty', desc: 'Air terjun Sarasah Bunta, Aka Barayun, Murai + sawah hijau' },
  { title: 'Global Reputation', desc: 'Dibandingkan dengan Yosemite National Park, AS' },
]
</script>

<template>
  <SectionShell id="tentang" eyebrow="Tentang Lembah Harau">
    <div class="grid lg:grid-cols-2 gap-12 items-center">
      <div v-motion :initial="{ opacity: 0, x: -40 }" :visible="{ opacity: 1, x: 0 }">
        <h2 class="text-3xl lg:text-4xl font-display font-bold text-forest">
          "The Yosemite of Indonesia"
        </h2>
        <p class="text-granite/70 font-body mt-4 leading-relaxed">
          Tebing granit & batu pasir setinggi 100–500 meter menjadikan Lembah Harau
          salah satu amfiteater panjat alami terindah di Asia Tenggara.
        </p>
        <div class="space-y-4 mt-8">
          <div v-for="(pt, i) in points" :key="i" class="flex gap-4">
            <span class="w-5 h-5 mt-1 rounded-full bg-canyon/20 flex items-center justify-center flex-shrink-0">
              <span class="w-2 h-2 rounded-full bg-canyon"></span>
            </span>
            <div>
              <h4 class="font-display font-semibold text-forest">{{ pt.title }}</h4>
              <p class="text-granite/60 text-sm">{{ pt.desc }}</p>
            </div>
          </div>
        </div>
      </div>
      <div v-motion :initial="{ opacity: 0, x: 40 }" :visible="{ opacity: 1, x: 0 }">
        <img :src="url" :alt="alt" class="w-full rounded-2xl shadow-xl" />
      </div>
    </div>
  </SectionShell>
</template>
