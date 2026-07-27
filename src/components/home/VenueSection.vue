<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useReducedMotion } from '../../composables/useReducedMotion.js'
import { useSiteMedia } from '../../composables/useSiteMedia.js'
import { venueGallery } from '../../constants/homeContent.js'
import SectionShell from '../layout/SectionShell.vue'

const { prefersReducedMotion } = useReducedMotion()
const sectionRef = ref(null)
const contourRef = ref(null)
const ctx = ref(null)

const mapMedia = useSiteMedia('venue_map')

onMounted(async () => {
  if (!contourRef.value || prefersReducedMotion.value) return

  const { default: gsap } = await import('gsap')
  const { ScrollTrigger } = await import('gsap/ScrollTrigger')

  ctx.value = gsap.context(() => {
    gsap.fromTo(
      contourRef.value.querySelectorAll('.contour-line'),
      { strokeDashoffset: 1000 },
      {
        strokeDashoffset: 0,
        duration: 2,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.value,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, sectionRef.value)
})

onUnmounted(() => {
  ctx.value?.revert()
})
</script>

<template>
  <SectionShell id="lokasi" eyebrow="Venue & Camp">
    <div ref="sectionRef">
    <div class="relative">
      <svg ref="contourRef" class="absolute top-0 left-0 w-full h-16 opacity-20" viewBox="0 0 1440 80" preserveAspectRatio="none">
        <path class="contour-line" d="M0 40 Q 200 20, 400 40 T 800 30 T 1200 45 T 1440 35" fill="none" stroke="#1B3A2B" stroke-width="2" stroke-dasharray="1000"/>
        <path class="contour-line" d="M0 55 Q 250 40, 500 55 T 1000 50 T 1440 60" fill="none" stroke="#4A4F45" stroke-width="1.5" stroke-dasharray="1000"/>
      </svg>
    </div>

    <h2 class="text-3xl lg:text-4xl font-display font-bold text-forest mb-4">Lokasi & Camp</h2>
    <p class="text-granite/60 font-body mb-8 max-w-2xl">
      Lembah Harau, Kab. Lima Puluh Kota, Sumatera Barat · 5 zona panjat utama.
    </p>

    <div class="grid lg:grid-cols-2 gap-8 mb-12" v-motion :initial="{ opacity: 0, y: 30 }" :visible="{ opacity: 1, y: 0 }">
      <div>
        <img :src="mapMedia.url.value" :alt="mapMedia.alt.value" class="w-full rounded-xl shadow-md" />
        <div class="grid grid-cols-2 gap-2 mt-4 text-sm font-body text-granite/60">
          <span>5 zona panjat</span>
          <span>Glamping-style camp</span>
          <span>Air terjun terdekat</span>
          <span>Sawah tradisional</span>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <div
          v-for="(item, i) in venueGallery"
          :key="i"
          v-motion
          :initial="{ opacity: 0, y: 20 }"
          :visible="{ opacity: 1, y: 0, transition: { delay: i * 80 } }"
          class="rounded-xl overflow-hidden shadow-sm"
          :class="i === 0 ? 'col-span-2' : ''"
        >
          <VenueImg :mediaKey="item.mediaKey" :index="i" />
        </div>
      </div>
    </div>
    </div>
  </SectionShell>
</template>

<script>
import { h, defineComponent } from 'vue'
import { useSiteMedia } from '../../composables/useSiteMedia.js'

const VenueImg = defineComponent({
  props: { mediaKey: String, index: Number },
  setup(props) {
    const { url, alt } = useSiteMedia(props.mediaKey)
    const isFirst = props.index === 0
    return () => h('img', {
      src: url.value,
      alt: alt.value,
      class: `w-full ${isFirst ? 'h-48' : 'h-40'} object-cover`,
    })
  },
})
</script>
