<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useReducedMotion } from '../../composables/useReducedMotion.js'
import { useSiteMedia } from '../../composables/useSiteMedia.js'
import { heroContent } from '../../constants/homeContent.js'
import ButtonPrimary from './ButtonPrimary.vue'
import { DURATION } from '../../constants/motion.js'

const { url, alt } = useSiteMedia(heroContent.mediaKey)
const { prefersReducedMotion } = useReducedMotion()
const heroRef = ref(null)
const tl = ref(null)

onMounted(async () => {
  if (prefersReducedMotion.value) return

  const { default: gsap } = await import('gsap')
  const { ScrollTrigger } = await import('gsap/ScrollTrigger')

  if (!heroRef.value) return
  const bg = heroRef.value.querySelector('.hero-bg')

  tl.value = gsap.to(bg, {
    y: '15%',
    ease: 'none',
    scrollTrigger: {
      trigger: heroRef.value,
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
    },
  })
})

onUnmounted(() => {
  if (tl.value?.scrollTrigger) {
    tl.value.scrollTrigger.kill()
  }
})
</script>

<template>
  <section ref="heroRef" class="relative h-screen min-h-[600px] flex items-center overflow-hidden">
    <div class="hero-bg absolute inset-0 scale-110">
      <img
        :src="url"
        :alt="alt"
        class="w-full h-full object-cover"
        loading="eager"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-forest/70 via-forest/40 to-forest/80"></div>
    </div>

    <svg class="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 1440 900" preserveAspectRatio="none">
      <path d="M0 600 Q 180 500, 360 550 T 720 480 T 1080 520 T 1440 450 L1440 900 L0 900Z" fill="#E8630C" opacity="0.3"/>
      <path d="M0 650 Q 200 580, 400 620 T 800 560 T 1200 600 T 1440 550 L1440 900 L0 900Z" fill="#1B3A2B" opacity="0.4"/>
    </svg>

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left w-full">
      <div v-motion :initial="{ opacity: 0, y: 40 }" :visible="{ opacity: 1, y: 0, transition: { duration: DURATION.entrance } }">
        <span class="text-canyon text-xs font-mono uppercase tracking-[0.2em]">3–7 November 2026</span>
        <h1 class="text-4xl sm:text-5xl lg:text-7xl font-display font-bold text-white mt-4 leading-tight">
          {{ heroContent.headline }}
        </h1>
        <p class="font-body text-base sm:text-lg mt-4 max-w-2xl lg:mx-0 mx-auto">
          <span class="font-display text-white/90">Harau International Climbing Festival</span>
          <span class="text-white/70"> · 3–7 November 2026 · Lembah Harau, Sumatera Barat</span>
        </p>
        <div class="flex flex-wrap gap-4 mt-8 justify-center lg:justify-start" v-motion :initial="{ opacity: 0, y: 20 }" :visible="{ opacity: 1, y: 0, transition: { duration: DURATION.entrance, delay: 200 } }">
          <ButtonPrimary to="/daftar">Daftar Kompetisi</ButtonPrimary>
          <ButtonPrimary href="#program-event" variant="outline">Pelajari Event</ButtonPrimary>
        </div>
      </div>
    </div>
  </section>
</template>
