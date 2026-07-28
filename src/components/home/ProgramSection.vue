<script setup>
import { ref } from 'vue'
import { useSiteMedia } from '../../composables/useSiteMedia.js'
import { programCards } from '../../constants/homeContent.js'
import SectionShell from '../layout/SectionShell.vue'
import ProgramModal from './ProgramModal.vue'

const selectedCard = ref(null)

function cardIcon(index) {
  const icons = [
    'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    'M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z',
    'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
    'M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-1.5.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6m18 0v-2a2 2 0 00-2-2M5 21H3m18 0h2',
    'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
    'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
  ]
  return icons[index] || icons[0]
}
</script>

<template>
  <SectionShell id="program-event" eyebrow="Program Event" class="bg-gradient-to-b from-limestone to-white">
    <h2 class="text-3xl lg:text-5xl font-display font-bold text-forest mb-4 leading-tight">
      What's On
    </h2>
    <p class="text-granite/60 font-body mb-12 lg:mb-16 max-w-2xl text-base lg:text-lg">
      6 program seru selama festival · dari kompetisi hingga kuliner khas Sumatera Barat.
    </p>

    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      <div
        v-for="(card, i) in programCards"
        :key="card.title"
        v-motion
        :initial="{ opacity: 0, y: 30 }"
        :visible="{ opacity: 1, y: 0, transition: { delay: i * 80 } }"
        class="group bg-white/70 backdrop-blur-sm border border-white/40 rounded-xl overflow-hidden shadow-glass hover:shadow-glass-lg transition-all duration-500 hover:-translate-y-2 cursor-pointer"
        @click="selectedCard = card"
      >
        <div class="aspect-[4/3] overflow-hidden relative">
          <ProgramImg :mediaKey="card.mediaKey" />
          <div class="absolute inset-0 bg-gradient-to-t from-forest/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div class="absolute top-3 left-3 w-8 h-8 rounded-lg bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm">
            <svg class="w-4 h-4 text-canyon" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" :d="cardIcon(i)"/>
            </svg>
          </div>
        </div>
        <div class="p-5 lg:p-6">
          <h3 class="font-display font-semibold text-forest text-lg lg:text-xl">{{ card.title }}</h3>
          <p class="text-granite/60 text-sm mt-2 font-body leading-relaxed">{{ card.desc }}</p>
        </div>
      </div>
    </div>
  </SectionShell>
  <ProgramModal v-if="selectedCard" :card="selectedCard" @close="selectedCard = null" />
</template>

<script>
import { h, defineComponent } from 'vue'
import { useSiteMedia } from '../../composables/useSiteMedia.js'

const ProgramImg = defineComponent({
  props: { mediaKey: String },
  setup(props) {
    const { url, alt } = useSiteMedia(props.mediaKey)
    return () => h('img', { src: url.value, alt: alt.value, class: 'w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out' })
  },
})
</script>
