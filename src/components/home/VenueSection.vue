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
        duration: 2.5,
        ease: 'power2.out',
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
  <SectionShell id="lokasi" eyebrow="Venue & Camp" class="bg-limestone">
    <div ref="sectionRef">
      <svg ref="contourRef" class="w-full h-12 lg:h-16 mb-4 opacity-25" viewBox="0 0 1440 80" preserveAspectRatio="none">
        <path class="contour-line" d="M0 40 Q 200 15, 400 40 T 800 25 T 1200 45 T 1440 30" fill="none" stroke="#1B3A2B" stroke-width="2" stroke-dasharray="1000"/>
        <path class="contour-line" d="M0 55 Q 250 35, 500 55 T 1000 45 T 1440 55" fill="none" stroke="#4A4F45" stroke-width="1.5" stroke-dasharray="1000"/>
        <path class="contour-line" d="M0 65 Q 300 50, 600 65 T 1200 55 T 1440 65" fill="none" stroke="#C9A24B" stroke-width="1" stroke-dasharray="1000" opacity="0.5"/>
      </svg>

      <h2 class="text-3xl lg:text-5xl font-display font-bold text-forest mb-4 leading-tight">Lokasi & Camp</h2>
      <p class="text-granite/60 font-body mb-8 lg:mb-12 max-w-2xl text-base lg:text-lg">
        Lembah Harau, Kab. Lima Puluh Kota, Sumatera Barat · 5 zona panjat utama.
      </p>

      <div class="grid lg:grid-cols-5 gap-6 lg:gap-8 mb-12" v-motion :initial="{ opacity: 0, y: 30 }" :visible="{ opacity: 1, y: 0 }">
        <div class="lg:col-span-2">
          <div class="rounded-xl overflow-hidden shadow-glass hover:shadow-glass-lg transition-shadow duration-300">
            <img :src="mapMedia.url.value" :alt="mapMedia.alt.value" class="w-full h-full object-cover" />
          </div>
          <div class="grid grid-cols-2 gap-2 mt-4">
            <div v-for="detail in ['5 Zona Panjat', 'Glamping Camp', 'Air Terjun', 'Sawah Tradisional']" :key="detail"
              class="flex items-center gap-2 text-xs font-body text-granite/60 bg-white/60 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/40"
            >
              <span class="w-1.5 h-1.5 rounded-full bg-canyon/60"></span>
              {{ detail }}
            </div>
          </div>
        </div>
        <div class="lg:col-span-3 grid grid-cols-2 gap-4 lg:gap-6">
          <div
            v-for="(item, i) in venueGallery"
            :key="i"
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :visible="{ opacity: 1, y: 0, transition: { delay: i * 80 } }"
            class="rounded-xl overflow-hidden shadow-glass hover:shadow-glass-lg transition-all duration-500 group relative"
            :class="i === 0 ? 'col-span-2 row-span-2' : ''"
          >
            <VenueImg :mediaKey="item.mediaKey" :index="i" />
            <div class="absolute inset-0 bg-gradient-to-t from-forest/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400"></div>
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
      class: `w-full ${isFirst ? 'h-64 lg:h-80' : 'h-40 lg:h-48'} object-cover group-hover:scale-105 transition-transform duration-700 ease-out`,
    })
  },
})
</script>
