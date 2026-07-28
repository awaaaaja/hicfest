<script setup>
import { h, defineComponent } from 'vue'
import { useSiteMedia } from '../../composables/useSiteMedia.js'
import { guestAthletes, guestArtists } from '../../constants/homeContent.js'
import SectionShell from '../layout/SectionShell.vue'

const GuestImg = defineComponent({
  props: { mediaKey: String },
  setup(props) {
    const { url, alt } = useSiteMedia(props.mediaKey)
    return () => h('img', {
      src: url.value,
      alt: alt.value,
      class: 'w-full h-full object-cover',
    })
  },
})
</script>

<template>
  <SectionShell
    id="bintang-tamu"
    eyebrow="SIAPA YANG HADIR"
    class="bg-gradient-to-b from-limestone to-white"
  >
    <h2 class="text-3xl lg:text-5xl font-display font-bold text-forest mb-3 leading-tight">
      Bintang Tamu
    </h2>
    <p class="text-amber-600/80 text-sm font-body italic mb-8 lg:mb-10">
      *TBC (To Be Confirmed) — daftar berikut masih dalam konfirmasi
    </p>

    <!-- Atlet Dunia -->
    <div class="mb-12 lg:mb-16">
      <div class="flex items-center gap-3 mb-6">
        <span class="w-1 h-6 rounded-full bg-gold"></span>
        <h3 class="font-display font-semibold text-xl lg:text-2xl text-forest">Atlet Dunia</h3>
      </div>
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
        <div
          v-for="(guest, i) in guestAthletes"
          :key="guest.name"
          v-motion
          :initial="{ opacity: 0, y: 24 }"
          :visible="{ opacity: 1, y: 0, transition: { delay: i * 80 } }"
          class="group flex flex-col items-center text-center bg-white/70 backdrop-blur-sm border border-granite/5 rounded-xl p-5 lg:p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-500"
        >
          <div class="w-24 h-24 lg:w-28 lg:h-28 rounded-full overflow-hidden border-2 border-gold/20 mb-4 ring-2 ring-gold/10 group-hover:ring-gold/30 transition-all duration-500">
            <GuestImg :mediaKey="guest.mediaKey" />
          </div>
          <h4 class="font-display font-semibold text-forest text-sm lg:text-base leading-tight">{{ guest.name }}</h4>
          <p class="text-granite/60 text-xs font-body mt-1.5 leading-snug">{{ guest.role }}</p>
          <p v-if="guest.bio" class="text-granite/40 text-xs font-body mt-1 italic">{{ guest.bio }}</p>
        </div>
      </div>
    </div>

    <!-- Bintang Tamu -->
    <div>
      <div class="flex items-center gap-3 mb-6">
        <span class="w-1 h-6 rounded-full bg-canyon"></span>
        <h3 class="font-display font-semibold text-xl lg:text-2xl text-forest">Bintang Tamu</h3>
      </div>
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
        <div
          v-for="(guest, i) in guestArtists"
          :key="guest.name"
          v-motion
          :initial="{ opacity: 0, y: 24 }"
          :visible="{ opacity: 1, y: 0, transition: { delay: i * 80 } }"
          class="group flex flex-col items-center text-center bg-white/70 backdrop-blur-sm border border-granite/5 rounded-xl p-5 lg:p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-500"
        >
          <div class="w-24 h-24 lg:w-28 lg:h-28 rounded-full overflow-hidden border-2 border-canyon/20 mb-4 ring-2 ring-canyon/10 group-hover:ring-canyon/30 transition-all duration-500">
            <GuestImg :mediaKey="guest.mediaKey" />
          </div>
          <h4 class="font-display font-semibold text-forest text-sm lg:text-base leading-tight">{{ guest.name }}</h4>
          <p class="text-granite/60 text-xs font-body mt-1.5 leading-snug">{{ guest.role }}</p>
          <p v-if="guest.bio" class="text-granite/40 text-xs font-body mt-1 italic">{{ guest.bio }}</p>
        </div>
      </div>
    </div>
  </SectionShell>
</template>
