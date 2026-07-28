<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useReducedMotion } from '../../composables/useReducedMotion.js'
import { timelineEntries } from '../../constants/homeContent.js'
import { DURATION, EASE } from '../../constants/motion.js'
import SectionShell from '../layout/SectionShell.vue'

import FlagIcon from '@heroicons/vue/24/outline/FlagIcon.js'
import SparklesIcon from '@heroicons/vue/24/outline/SparklesIcon.js'
import ExclamationTriangleIcon from '@heroicons/vue/24/outline/ExclamationTriangleIcon.js'
import AcademicCapIcon from '@heroicons/vue/24/outline/AcademicCapIcon.js'
import MusicalNoteIcon from '@heroicons/vue/24/outline/MusicalNoteIcon.js'
import ArrowRightOnRectangleIcon from '@heroicons/vue/24/outline/ArrowRightOnRectangleIcon.js'
import TrophyIcon from '@heroicons/vue/24/outline/TrophyIcon.js'
import CalendarDaysIcon from '@heroicons/vue/24/solid/CalendarDaysIcon.js'
import ClockIcon from '@heroicons/vue/24/solid/ClockIcon.js'

const { prefersReducedMotion } = useReducedMotion()
const sectionRef = ref(null)
const lineRef = ref(null)
const entriesRef = ref(null)
const ctx = ref(null)
const now = ref(Date.now())
let timer = null

const activityIcons = [
  { component: FlagIcon, label: 'Pembukaan' },
  { component: SparklesIcon, label: 'Pembukaan' },
  { component: ExclamationTriangleIcon, label: 'Wisata' },
  { component: TrophyIcon, label: 'Kompetisi' },
  { component: AcademicCapIcon, label: 'Pembinaan' },
  { component: TrophyIcon, label: 'Kompetisi' },
  { component: MusicalNoteIcon, label: 'Hiburan' },
  { component: ArrowRightOnRectangleIcon, label: 'Kepulangan' },
]

const TARGET = new Date('2026-11-03T08:00:00+07:00').getTime()

const countdown = computed(() => {
  const diff = TARGET - now.value
  if (diff <= 0) return null
  const d = Math.floor(diff / 86400000)
  const h = Math.floor((diff % 86400000) / 3600000)
  const m = Math.floor((diff % 3600000) / 60000)
  const s = Math.floor((diff % 60000) / 1000)
  return { d, h, m, s }
})

const isEventActive = computed(() => {
  const start = new Date('2026-11-03T08:00:00+07:00').getTime()
  const end = new Date('2026-11-08T23:59:00+07:00').getTime()
  return now.value >= start && now.value <= end
})

const isEventOver = computed(() => {
  return now.value > new Date('2026-11-08T23:59:00+07:00').getTime()
})

const isLastEvent = (i) => timelineEntries[i]?.isPostEvent

onMounted(async () => {
  timer = setInterval(() => { now.value = Date.now() }, 1000)

  if (!sectionRef.value) return

  const { default: gsap } = await import('gsap')
  const { ScrollTrigger } = await import('gsap/ScrollTrigger')

  ctx.value = gsap.context(() => {
    ScrollTrigger.refresh()

    if (!prefersReducedMotion.value) {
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
    }

    const items = sectionRef.value.querySelectorAll('.timeline-item')
    items.forEach((item, i) => {
      gsap.fromTo(
        item,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: DURATION.slow / 1000,
          ease: EASE.smooth,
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
  clearInterval(timer)
  ctx.value?.revert()
})
</script>

<template>
  <SectionShell eyebrow="Jadwal Acara" id="timeline" class="bg-surface-warm">
    <div ref="sectionRef">
      <h2 class="text-3xl lg:text-5xl font-display font-bold text-forest mb-4 leading-tight">Timeline</h2>
      <p class="text-granite/60 font-body mb-8 lg:mb-10 max-w-2xl text-base lg:text-lg">
        Dari pra-event hingga kepulangan &middot; 6 hari penuh petualangan.
      </p>

      <!-- Real-time countdown -->
      <div v-if="countdown" class="mb-12 lg:mb-16">
        <div class="inline-flex items-center gap-2 text-gold font-mono text-xs uppercase tracking-widest mb-3">
          <ClockIcon class="w-4 h-4" />
          <span>Gelaran Dimulai Dalam</span>
        </div>
        <div class="flex gap-3 lg:gap-4">
          <div v-for="(val, unit) in { d: 'Hari', h: 'Jam', m: 'Menit', s: 'Detik' }" :key="unit"
            class="flex flex-col items-center bg-white/60 backdrop-blur-sm rounded-xl px-4 py-3 lg:px-6 lg:py-4 shadow-sm border border-granite/5 min-w-[72px] lg:min-w-[88px]"
          >
            <span class="text-2xl lg:text-3xl font-display font-bold text-forest tabular-nums leading-none">
              {{ String(countdown[unit]).padStart(2, '0') }}
            </span>
            <span class="text-xs font-mono uppercase tracking-wider text-granite/50 mt-1.5">{{ unit }}</span>
          </div>
        </div>
      </div>

      <div v-else-if="isEventActive" class="mb-12 lg:mb-16">
        <div class="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 rounded-full text-gold text-sm font-semibold">
          <SparklesIcon class="w-4 h-4" />
          <span>Acara Sedang Berlangsung!</span>
        </div>
      </div>

      <div v-else-if="isEventOver" class="mb-12 lg:mb-16">
        <div class="inline-flex items-center gap-2 px-4 py-2 bg-granite/10 rounded-full text-granite/60 text-sm font-medium">
          <CalendarDaysIcon class="w-4 h-4" />
          <span>Acara Telah Selesai</span>
        </div>
      </div>

      <div class="relative max-w-4xl mx-auto">
        <!-- Clean gold line -->
        <div
          ref="lineRef"
          class="absolute left-6 md:left-1/2 top-0 bottom-0 w-[3px] origin-top -translate-x-1/2 rounded-full"
          :class="prefersReducedMotion ? 'bg-gradient-to-b from-gold/60 to-gold/20' : 'bg-gradient-to-b from-gold/60 to-gold/20'"
          :style="prefersReducedMotion ? {} : { transform: prefersReducedMotion ? 'scaleY(1)' : undefined }"
        ></div>

        <div ref="entriesRef" class="space-y-10 lg:space-y-14">
          <div
            v-for="(entry, i) in timelineEntries"
            :key="i"
            class="timeline-item relative flex flex-col md:flex-row gap-4 lg:gap-8 group"
            :class="i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'"
            role="listitem"
            tabindex="0"
          >
            <div class="hidden md:block w-1/2"></div>

            <!-- Gold dot node -->
            <div
              class="absolute left-6 md:left-1/2 z-10 -translate-x-1/2 top-4 lg:top-6"
              :class="isLastEvent(i) ? 'opacity-40' : ''"
            >
              <div
                class="w-4 h-4 rounded-full border-2 flex items-center justify-center transition-transform duration-300 group-hover:scale-125"
                :class="isLastEvent(i)
                  ? 'border-granite/40 bg-white'
                  : 'border-gold bg-white shadow-[0_0_0_4px_rgba(201,162,75,0.15)]'"
              >
                <div
                  class="w-1.5 h-1.5 rounded-full"
                  :class="isLastEvent(i) ? 'bg-granite/30' : 'bg-gold'"
                ></div>
              </div>
            </div>

            <!-- Desktop connector line -->
            <div
              class="hidden md:block absolute top-[40px] h-px w-6 lg:w-10"
              :class="i % 2 === 0
                ? 'left-1/2 bg-gradient-to-r from-gold/40 to-transparent'
                : 'right-1/2 bg-gradient-to-l from-gold/40 to-transparent'"
              :style="{ opacity: isLastEvent(i) ? 0.3 : 1 }"
            ></div>

            <!-- Content card -->
            <div
              class="w-full md:w-1/2 pl-14 md:pl-0"
              :class="i % 2 === 0 ? 'md:pr-0 lg:pr-0 md:text-left' : 'md:pl-0 lg:pl-0'"
            >
              <div
                class="bg-white/70 backdrop-blur-sm rounded-xl shadow-sm border border-granite/5 p-4 lg:p-6 transition-all duration-500 ease-out hover:shadow-lg hover:-translate-y-1 hover:border-gold/20 focus-visible:ring-2 focus-visible:ring-gold/40 focus-visible:outline-none group/card"
                :class="[
                  i % 2 === 0 ? 'md:ml-2 lg:ml-4' : 'md:mr-2 lg:mr-4',
                  isLastEvent(i) ? 'opacity-60' : ''
                ]"
              >
                <div class="flex items-start gap-3 mb-3">
                  <div
                    class="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 group-hover/card:scale-110 group-hover/card:rotate-3"
                    :class="isLastEvent(i)
                      ? 'bg-granite/10 text-granite/50'
                      : 'bg-gold/10 text-gold'"
                  >
                    <component
                      :is="activityIcons[i]?.component"
                      class="w-5 h-5"
                    />
                  </div>

                  <div class="flex-1 min-w-0">
                    <div class="flex flex-wrap items-center gap-2">
                      <span
                        class="inline-block text-xs font-mono uppercase tracking-[0.15em] px-2.5 py-1 rounded-full"
                        :class="isLastEvent(i)
                          ? 'text-granite/50 bg-granite/10'
                          : 'text-gold bg-gold/10'"
                      >
                        {{ entry.label }}
                      </span>
                      <span
                        class="inline-block text-xs font-mono text-granite/40"
                      >
                        {{ entry.date }}
                      </span>
                    </div>
                  </div>
                </div>

                <h3
                  class="font-display font-semibold text-lg lg:text-xl leading-tight"
                  :class="isLastEvent(i) ? 'text-granite' : 'text-forest'"
                >
                  {{ entry.title }}
                </h3>

                <p
                  class="text-sm lg:text-base font-body mt-2 leading-relaxed"
                  :class="isLastEvent(i) ? 'text-granite/40' : 'text-granite/60'"
                >
                  {{ entry.desc }}
                </p>
              </div>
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
