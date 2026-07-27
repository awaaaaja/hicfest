<script setup>
import { useSiteMedia } from '../../composables/useSiteMedia.js'
import { endorsementLogos } from '../../constants/homeContent.js'
import SectionShell from '../layout/SectionShell.vue'

function useLogoMedia(key) {
  return useSiteMedia(key)
}
</script>

<template>
  <SectionShell class="bg-white border-t border-granite/10" eyebrow="Dukungan Resmi">
    <p class="text-granite/70 font-body text-sm max-w-2xl mb-10">
      Diselenggarakan resmi di bawah FPTI Sumatera Barat, direkomendasikan
      PP FPTI Indonesia, dan didukung Gubernur Sumatera Barat.
    </p>

    <div class="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
      <div
        v-for="(logo, i) in endorsementLogos"
        :key="logo.name"
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :visible="{ opacity: 1, y: 0, transition: { delay: i * 80 } }"
        class="flex flex-col items-center gap-2"
      >
        <LogoImg :mediaKey="logo.mediaKey" />
        <span class="text-granite/50 text-xs font-body text-center">{{ logo.name }}</span>
      </div>
    </div>
  </SectionShell>
</template>

<script>
import { h, defineComponent } from 'vue'
import { useSiteMedia } from '../../composables/useSiteMedia.js'

const LogoImg = defineComponent({
  props: { mediaKey: String },
  setup(props) {
    const { url, alt } = useSiteMedia(props.mediaKey)
    return () => h('img', {
      src: url.value,
      alt: alt.value,
      class: 'w-20 h-20 object-contain opacity-60 hover:opacity-100 transition-opacity',
    })
  },
})
</script>
