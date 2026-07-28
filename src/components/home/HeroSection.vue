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
  const contourLines = heroRef.value.querySelectorAll('.hero-contour path')
  const scrollHint = heroRef.value.querySelector('.scroll-hint')

  tl.value = gsap.to(bg, {
    y: '12%',
    scale: 1.05,
    ease: 'none',
    scrollTrigger: {
      trigger: heroRef.value,
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5,
    },
  })

  gsap.fromTo(contourLines,
    { strokeDashoffset: 2000 },
    {
      strokeDashoffset: 0,
      duration: 3,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: heroRef.value,
        start: 'top 60%',
        toggleActions: 'play none none none',
      },
    }
  )

  gsap.to(scrollHint, {
    y: 8,
    opacity: 0.4,
    duration: 1.5,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
  })

  gsap.to(scrollHint, {
    autoAlpha: 0,
    scrollTrigger: {
      trigger: heroRef.value,
      start: 'center center',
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
  <section ref="heroRef" class="relative h-screen min-h-[680px] flex items-center overflow-hidden">
    <div class="hero-bg absolute inset-0 scale-110">
      <img
        :src="url"
        :alt="alt"
        class="w-full h-full object-cover"
        loading="eager"
      />
      <div class="absolute inset-0" style="background: radial-gradient(ellipse 120% 80% at 30% 100%, rgba(27,58,43,0.92) 0%, rgba(27,58,43,0.55) 45%, rgba(27,58,43,0.3) 100%);"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-forest/60 to-transparent"></div>
    </div>

    <svg class="hero-contour absolute inset-0 w-full h-full opacity-15" viewBox="0 0 1440 900" preserveAspectRatio="none">
      <path d="M0 600 Q 180 480, 360 540 T 720 460 T 1080 500 T 1440 430 L1440 900 L0 900Z" fill="#E8630C" opacity="0.2"/>
      <path d="M0 650 Q 200 560, 400 600 T 800 540 T 1200 580 T 1440 520 L1440 900 L0 900Z" fill="#1B3A2B" opacity="0.3"/>
      <path d="M0 720 Q 250 650, 500 700 T 1000 640 T 1440 680 L1440 900 L0 900Z" fill="#C9A24B" opacity="0.1"/>
    </svg>

    <div class="absolute inset-0 opacity-[0.03] pointer-events-none" style="background-image: radial-gradient(circle at 25% 50%, white 1px, transparent 1px); background-size: 40px 40px;"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left w-full">
      <div v-motion :initial="{ opacity: 0, y: 40 }" :visible="{ opacity: 1, y: 0, transition: { duration: DURATION.entrance } }">
        <span class="text-canyon text-xs font-mono uppercase tracking-[0.25em] inline-flex items-center gap-2">
          <span class="w-6 h-px bg-canyon/60"></span>
          3–7 November 2026
        </span>
        <h1 class="text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-display font-bold text-white mt-6 leading-[0.95] tracking-tight">
          <span class="font-light italic text-white/70">Conquering</span>
          <br />
          <span class="text-canyon">Vertical</span>
          <br />
          Horizon
        </h1>
        <div class="flex flex-wrap items-center gap-x-6 gap-y-2 mt-6 text-sm lg:text-base">
          <span class="text-white/80 font-body flex items-center gap-2">
            <svg class="w-4 h-4 text-canyon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            Lembah Harau, Sumatera Barat
          </span>
          <span class="flex items-center gap-2">
            <span class="w-1 h-1 rounded-full bg-canyon/60"></span>
            <span class="font-display text-white/70">Harau International Climbing Festival</span>
          </span>
        </div>
        <div class="flex flex-wrap gap-4 mt-10 justify-center lg:justify-start" v-motion :initial="{ opacity: 0, y: 20 }" :visible="{ opacity: 1, y: 0, transition: { duration: DURATION.entrance, delay: 200 } }">
          <ButtonPrimary to="/daftar">Daftar Kompetisi</ButtonPrimary>
          <ButtonPrimary href="#program-event" variant="outline">Pelajari Event</ButtonPrimary>
        </div>
      </div>
    </div>

    <div class="scroll-hint absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
      <span class="text-xs font-mono uppercase tracking-[0.2em]">Scroll</span>
      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
      </svg>
    </div>
  </section>
</template>
