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
        duration: 2,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.value,
          start: 'top 60%',
          end: 'bottom 10%',
          scrub: 1,
        },
      }
    )

    const items = sectionRef.value.querySelectorAll('.timeline-item')
    items.forEach((item) => {
      gsap.fromTo(
        item,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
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
  <SectionShell eyebrow="Jadwal Acara" id="timeline" class="bg-surface-warm">
    <div ref="sectionRef">
      <h2 class="text-3xl lg:text-5xl font-display font-bold text-forest mb-4 leading-tight">Timeline</h2>
      <p class="text-granite/60 font-body mb-12 lg:mb-16 max-w-2xl text-base lg:text-lg">
        Dari pra-event hingga kepulangan · 6 hari penuh petualangan.
      </p>

      <div class="relative max-w-4xl mx-auto">
        <div
          ref="lineRef"
          class="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 origin-top"
          :class="prefersReducedMotion ? '' : ''"
          style="background: repeating-linear-gradient(to bottom, #E8630C 0px, #E8630C 6px, transparent 6px, transparent 12px);"
          :style="prefersReducedMotion ? { transform: 'scaleY(1)' } : {}"
        ></div>

        <div class="space-y-10 lg:space-y-14">
          <div
            v-for="(entry, i) in timelineEntries"
            :key="i"
            class="timeline-item relative flex flex-col md:flex-row gap-4 lg:gap-8"
            :class="i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'"
          >
            <div class="hidden md:block w-1/2"></div>
            <div class="absolute left-6 md:left-1/2 w-5 h-5 -translate-x-1/2 mt-2 rounded-full bg-limestone border-2 border-canyon z-10 shadow-sm flex items-center justify-center">
              <div class="w-2 h-2 rounded-full bg-canyon"></div>
            </div>
            <div
              class="w-full md:w-1/2 pl-14 md:pl-0"
              :class="i % 2 === 0 ? 'md:pr-10 lg:md:pr-16 md:text-right' : 'md:pl-10 lg:md:pl-16'"
            >
              <span class="inline-block text-canyon text-[10px] font-mono uppercase tracking-[0.15em] bg-canyon/10 px-3 py-1 rounded-full mb-2">{{ entry.label }}</span>
              <time class="block text-granite/40 text-sm font-mono mt-1">{{ entry.date }}</time>
              <h3 class="font-display font-semibold text-forest text-xl lg:text-2xl mt-2 leading-tight">{{ entry.title }}</h3>
              <p class="text-granite/60 text-sm lg:text-base font-body mt-2 leading-relaxed">{{ entry.desc }}</p>
            </div>
          </div>
        </div>
      </div>

      <p class="text-granite/30 text-xs font-body text-center mt-10 max-w-xl mx-auto">
        * Tanggal 8 November adalah hari kepulangan, bukan hari acara inti.
      </p>
    </div>
  </SectionShell>
</template>
