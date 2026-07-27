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
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
    :class="scrolled
      ? 'bg-white/90 backdrop-blur-xl shadow-glass border-b border-glass-border'
      : 'bg-transparent'"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 lg:h-20">
        <router-link to="/" class="flex items-center gap-2.5 group">
          <div class="relative">
            <svg class="w-8 h-8" viewBox="0 0 32 32" fill="none">
              <path d="M16 2L4 12v8l12 10 12-10v-8L16 2z" :fill="scrolled ? '#1B3A2B' : 'white'" opacity="0.15"/>
              <path d="M16 6L8 13v6l8 7 8-7v-6l-8-7z" fill="#E8630C"/>
            </svg>
          </div>
          <span
            class="font-display text-xl font-bold transition-colors duration-300"
            :class="scrolled ? 'text-forest' : 'text-white'"
          >HICFEST</span>
        </router-link>

        <button
          class="md:hidden relative z-50 p-2 transition-colors"
          :class="scrolled ? 'text-forest' : 'text-white'"
          @click="toggleMobile"
          :aria-label="mobileOpen ? 'Tutup menu' : 'Buka menu'"
        >
          <Bars3Icon v-if="!mobileOpen" class="w-6 h-6" />
          <XMarkIcon v-else class="w-6 h-6" />
        </button>

        <div class="hidden md:flex items-center gap-8">
          <router-link
            v-for="link in [{ to: '/', label: 'Beranda' }, { to: '/', label: 'Tentang', hash: '#tentang' }, { to: '/', label: 'Program', hash: '#program-event' }, { to: '/', label: 'Lokasi', hash: '#lokasi' }]"
            :key="link.label"
            :to="link.hash ? link.to + link.hash : link.to"
            class="relative text-sm font-body font-medium transition-colors duration-200 group"
            :class="scrolled ? 'text-granite-600 hover:text-forest' : 'text-white/80 hover:text-white'"
          >
            {{ link.label }}
            <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-canyon transition-all duration-300 group-hover:w-full"></span>
          </router-link>
          <router-link
            to="/daftar"
            class="bg-canyon hover:bg-canyon-600 text-white px-5 py-2.5 rounded-lg font-body text-sm font-semibold transition-all duration-200 hover:shadow-glow-canyon active:scale-[0.97]"
          >
            Daftar
          </router-link>
        </div>
      </div>
    </div>

    <transition name="drawer">
      <div
        v-if="mobileOpen"
        class="md:hidden fixed inset-0 z-40"
      >
        <div class="absolute inset-0 bg-black/40 backdrop-blur-sm" @click="closeMobile"></div>
        <div class="absolute right-0 top-0 h-full w-72 bg-white shadow-glass-lg">
          <div class="flex flex-col gap-1 pt-24 px-6">
            <router-link
              v-for="link in [{ to: '/', label: 'Beranda' }, { to: '/', label: 'Tentang', hash: '#tentang' }, { to: '/', label: 'Program', hash: '#program-event' }, { to: '/', label: 'Lokasi', hash: '#lokasi' }]"
              :key="link.label"
              :to="link.hash ? link.to + link.hash : link.to"
              class="text-granite-600 hover:text-forest text-lg font-body font-medium py-3 border-b border-granite-50 transition-colors"
              @click="closeMobile"
            >
              {{ link.label }}
            </router-link>
            <router-link
              to="/daftar"
              class="bg-canyon hover:bg-canyon-600 text-white px-5 py-3 rounded-lg font-body text-sm font-semibold text-center mt-4 transition-all active:scale-[0.97]"
              @click="closeMobile"
            >
              Daftar
            </router-link>
          </div>
        </div>
      </div>
    </transition>
  </nav>
</template>

<style scoped>
.drawer-enter-active {
  transition: opacity 0.3s ease;
}
.drawer-enter-active > div:last-child {
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.drawer-leave-active {
  transition: opacity 0.2s ease;
}
.drawer-leave-active > div:last-child {
  transition: transform 0.2s ease;
}
.drawer-enter-from {
  opacity: 0;
}
.drawer-enter-from > div:last-child {
  transform: translateX(100%);
}
.drawer-leave-to {
  opacity: 0;
}
.drawer-leave-to > div:last-child {
  transform: translateX(100%);
}
</style>
