<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { Bars3Icon, XMarkIcon } from '@heroicons/vue/24/outline'

const scrolled = ref(false)
const mobileOpen = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 50
}

function toggleMobile() {
  mobileOpen.value = !mobileOpen.value
}

function closeMobile() {
  mobileOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-colors duration-300"
    :class="scrolled ? 'bg-forest shadow-lg' : 'bg-forest/60 backdrop-blur-sm'"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 lg:h-20">
        <router-link to="/" class="flex items-center gap-2 text-white font-display text-xl font-bold">
          <svg class="w-8 h-8" viewBox="0 0 32 32" fill="none">
            <path d="M16 2L4 12v8l12 10 12-10v-8L16 2z" fill="currentColor" opacity="0.2"/>
            <path d="M16 6L8 13v6l8 7 8-7v-6l-8-7z" class="text-canyon" fill="currentColor"/>
          </svg>
          HICFEST
        </router-link>

        <button
          class="md:hidden text-white p-2"
          @click="toggleMobile"
          aria-label="Toggle menu"
        >
          <Bars3Icon v-if="!mobileOpen" class="w-6 h-6" />
          <XMarkIcon v-else class="w-6 h-6" />
        </button>

        <div
          class="hidden md:flex items-center gap-6"
        >
          <router-link to="/" class="text-white/80 hover:text-white transition-colors text-sm font-body" @click="closeMobile">Beranda</router-link>
          <a href="#tentang" class="text-white/80 hover:text-white transition-colors text-sm font-body">Tentang</a>
          <a href="#program-event" class="text-white/80 hover:text-white transition-colors text-sm font-body">Program</a>
          <a href="#kompetisi" class="text-white/80 hover:text-white transition-colors text-sm font-body">Kompetisi</a>
          <a href="#lokasi" class="text-white/80 hover:text-white transition-colors text-sm font-body">Lokasi</a>
          <router-link
            to="/daftar"
            class="bg-canyon hover:bg-canyon/90 text-white px-5 py-2 rounded-lg font-body text-sm font-semibold transition-all duration-200 hover:scale-105"
          >
            Daftar
          </router-link>
        </div>
      </div>

      <div
        v-if="mobileOpen"
        class="md:hidden bg-forest border-t border-white/10 pb-4"
      >
        <div class="flex flex-col gap-3 pt-4 px-2">
          <router-link to="/" class="text-white/80 hover:text-white transition-colors text-sm font-body px-3 py-2" @click="closeMobile">Beranda</router-link>
          <a href="#tentang" class="text-white/80 hover:text-white transition-colors text-sm font-body px-3 py-2" @click="closeMobile">Tentang</a>
          <a href="#program-event" class="text-white/80 hover:text-white transition-colors text-sm font-body px-3 py-2" @click="closeMobile">Program</a>
          <a href="#kompetisi" class="text-white/80 hover:text-white transition-colors text-sm font-body px-3 py-2" @click="closeMobile">Kompetisi</a>
          <a href="#lokasi" class="text-white/80 hover:text-white transition-colors text-sm font-body px-3 py-2" @click="closeMobile">Lokasi</a>
          <router-link
            to="/daftar"
            class="bg-canyon text-white px-5 py-2 rounded-lg font-body text-sm font-semibold text-center"
            @click="closeMobile"
          >
            Daftar
          </router-link>
        </div>
      </div>
    </div>
  </nav>
</template>
