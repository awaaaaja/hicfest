<script setup>
import { useSiteMedia } from '../../composables/useSiteMedia.js'
import { cultureCards } from '../../constants/homeContent.js'
import SectionShell from '../layout/SectionShell.vue'

function useCultureMedia(key) {
  return useSiteMedia(key)
}
</script>

<template>
  <SectionShell class="bg-white" eyebrow="Budaya & Pengalaman">
    <h2 class="text-3xl lg:text-4xl font-display font-bold text-forest mb-4">
      Lebih dari Sekadar Panjat Tebing
    </h2>
    <p class="text-granite/60 font-body mb-12 max-w-2xl">
      Nikmati kekayaan budaya Minangkabau dan keindahan alam Lembah Harau.
    </p>

    <div class="grid md:grid-cols-2 gap-8">
      <div
        v-for="(card, i) in cultureCards"
        :key="card.title"
        v-motion
        :initial="{ opacity: 0, y: 30 }"
        :visible="{ opacity: 1, y: 0, transition: { delay: i * 100 } }"
        class="bg-limestone rounded-xl overflow-hidden shadow-sm"
      >
        <CultureImg :mediaKey="card.mediaKey" />
        <div class="p-6">
          <h3 class="font-display font-semibold text-forest text-lg">{{ card.title }}</h3>
          <p class="text-granite/60 text-sm font-body mt-2">{{ card.desc }}</p>
        </div>
      </div>
    </div>
  </SectionShell>
</template>

<script>
import { h, defineComponent } from 'vue'
import { useSiteMedia } from '../../composables/useSiteMedia.js'

const CultureImg = defineComponent({
  props: { mediaKey: String },
  setup(props) {
    const { url, alt } = useSiteMedia(props.mediaKey)
    return () => h('img', { src: url.value, alt: alt.value, class: 'w-full h-56 object-cover' })
  },
})
</script>
