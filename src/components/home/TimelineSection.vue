<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useReducedMotion } from '../../composables/useReducedMotion.js'
import { timelineEntries } from '../../constants/homeContent.js'
import SectionShell from '../layout/SectionShell.vue'

const { prefersReducedMotion } = useReducedMotion()
const sectionRef = ref(null)
const lineRef = ref(null)
const ctx = ref(null)

onMounted(async () => {
  if (!sectionRef.value || prefersReducedMotion.value) return

  const { default: gsap } = await import('gsap')
  const { ScrollTrigger } = await import('gsap/ScrollTrigger')

  ctx.value = gsap.context(() => {
    gsap.fromTo(
      lineRef.value,
      { scaleY: 0 },
      {
        scaleY: 1,
        duration: 1.5,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.value,
          start: 'top 60%',
          end: 'bottom 20%',
          scrub: 1,
        },
      }
    )

    const items = sectionRef.value.querySelectorAll('.timeline-item')
    items.forEach((item) => {
      gsap.fromTo(
        item,
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )
    })
  }, sectionRef.value)
})

onUnmounted(() => {
  ctx.value?.revert()
})
</script>

<template>
  <SectionShell eyebrow="Jadwal Acara" id="timeline">
    <div ref="sectionRef">
    <h2 class="text-3xl lg:text-4xl font-display font-bold text-forest mb-4">Timeline</h2>
    <p class="text-granite/60 font-body mb-12 max-w-2xl">
      Dari pra-event hingga kepulangan · 6 hari penuh petualangan.
    </p>

    <div class="relative max-w-3xl mx-auto">
      <div
        ref="lineRef"
        class="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-canyon/30 origin-top"
        :style="prefersReducedMotion ? { transform: 'scaleY(1)' } : {}"
      ></div>

      <div class="space-y-12">
        <div
          v-for="(entry, i) in timelineEntries"
          :key="i"
          class="timeline-item relative flex flex-col md:flex-row gap-6"
          :class="i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'"
          :style="prefersReducedMotion ? {} : {}"
        >
          <div class="hidden md:block w-1/2"></div>
          <div class="absolute left-4 md:left-1/2 w-4 h-4 -translate-x-1/2 mt-1.5 rounded-full border-2 border-canyon bg-limestone z-10"></div>
          <div class="w-full md:w-1/2 pl-10 md:pl-0" :class="i % 2 === 0 ? 'md:pr-10 md:text-right' : 'md:pl-10'">
            <span class="text-canyon text-xs font-mono uppercase tracking-wider">{{ entry.label }}</span>
            <time class="block text-granite/50 text-sm font-mono mt-1">{{ entry.date }}</time>
            <h3 class="font-display font-semibold text-forest text-lg mt-2">{{ entry.title }}</h3>
            <p class="text-granite/60 text-sm font-body mt-1">{{ entry.desc }}</p>
          </div>
        </div>
      </div>
    </div>

    <p class="text-granite/40 text-xs font-body text-center mt-8 max-w-xl mx-auto">
      * Tanggal 8 November adalah hari kepulangan, bukan hari acara inti.
    </p>
    </div>
  </SectionShell>
</template>
