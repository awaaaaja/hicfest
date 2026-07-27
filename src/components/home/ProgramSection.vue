<script setup>
import { useSiteMedia } from '../../composables/useSiteMedia.js'
import { programCards } from '../../constants/homeContent.js'
import SectionShell from '../layout/SectionShell.vue'
</script>

<template>
  <SectionShell id="program-event" eyebrow="Program Event" class="bg-limestone">
    <h2 class="text-3xl lg:text-4xl font-display font-bold text-forest mb-4">
      What's On
    </h2>
    <p class="text-granite/60 font-body mb-12 max-w-2xl">
      6 program seru selama festival · dari kompetisi hingga kuliner khas Sumatera Barat.
    </p>

    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="(card, i) in programCards"
        :key="card.title"
        v-motion
        :initial="{ opacity: 0, y: 30 }"
        :visible="{ opacity: 1, y: 0, transition: { delay: i * 80 } }"
        class="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300 cursor-default"
      >
        <div class="aspect-[4/3] overflow-hidden">
          <ProgramImg :mediaKey="card.mediaKey" />
        </div>
        <div class="p-5">
          <h3 class="font-display font-semibold text-forest text-lg">{{ card.title }}</h3>
          <p class="text-granite/60 text-sm mt-2 font-body">{{ card.desc }}</p>
        </div>
      </div>
    </div>
  </SectionShell>
</template>

<script>
import { h, defineComponent } from 'vue'
import { useSiteMedia } from '../../composables/useSiteMedia.js'

const ProgramImg = defineComponent({
  props: { mediaKey: String },
  setup(props) {
    const { url, alt } = useSiteMedia(props.mediaKey)
    return () => h('img', { src: url.value, alt: alt.value, class: 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500' })
  },
})
</script>
