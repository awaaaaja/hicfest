<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../../store/auth.js'
import { useAdminAuth } from '../../composables/useAdminAuth.js'
import { useReducedMotion } from '../../composables/useReducedMotion.js'
import {
  ChartBarSquareIcon,
  UsersIcon,
  ArrowTrendingUpIcon,
  PhotoIcon,
  Cog6ToothIcon,
  CurrencyDollarIcon,
  WrenchScrewdriverIcon,
  ArrowLeftEndOnRectangleIcon,
  Bars3Icon,
  XMarkIcon,
} from '@heroicons/vue/24/outline'

const route = useRoute()
const router = useRouter()
const store = useAuthStore()
const { signOut } = useAdminAuth()
const { prefersReducedMotion } = useReducedMotion()

const sidebarOpen = ref(false)

const menuGroups = [
  {
    items: [
      { label: 'Dashboard', icon: ChartBarSquareIcon, to: '/admin/dashboard' },
      { label: 'Pendaftar', icon: UsersIcon, to: '/admin/registrants' },
      { label: 'Traffic', icon: ArrowTrendingUpIcon, to: '/admin/traffic' },
      { label: 'Media', icon: PhotoIcon, to: '/admin/media' },
    ],
  },
  {
    label: 'Pengaturan',
    icon: Cog6ToothIcon,
    items: [
      { label: 'Biaya', icon: CurrencyDollarIcon, to: '/admin/settings/fees' },
      { label: 'Umum', icon: WrenchScrewdriverIcon, to: '/admin/settings/general' },
    ],
  },
]

const activeSubmenu = ref(null)

const isActive = (item) => route.path === item.to

function toggleSubmenu(group) {
  if (activeSubmenu.value === group.label) {
    activeSubmenu.value = null
  } else {
    activeSubmenu.value = group.label
  }
}

function isSubmenuOpen(group) {
  if (!group.label) return true
  if (activeSubmenu.value === group.label) return true
  return group.items.some(item => isActive(item))
}

function navigate(item) {
  router.push(item.to)
  sidebarOpen.value = false
}

async function handleLogout() {
  await signOut()
  router.push('/admin/login')
}
</script>

<template>
  <div class="min-h-screen bg-limestone flex">
    <!-- Overlay mobile -->
    <div
      v-if="sidebarOpen"
      class="fixed inset-0 bg-black/40 z-40 md:hidden"
      @click="sidebarOpen = false"
    ></div>

    <!-- Sidebar -->
    <aside
      class="fixed inset-y-0 left-0 z-50 w-64 bg-forest flex flex-col transition-transform duration-300 md:static md:translate-x-0"
      :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full'"
    >
      <!-- Brand -->
      <div class="flex items-center justify-between px-5 h-16 border-b border-white/10">
        <router-link to="/admin/dashboard" class="text-white font-display font-bold text-lg tracking-tight" @click="sidebarOpen = false">
          HICFEST<span class="text-canyon">.</span>admin
        </router-link>
        <button class="md:hidden text-white/60 hover:text-white" @click="sidebarOpen = false">
          <XMarkIcon class="w-5 h-5" />
        </button>
      </div>

      <!-- Menu -->
      <nav class="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        <template v-for="group in menuGroups" :key="group.label || group.items[0].label">
          <!-- Group header dengan toggle -->
          <button
            v-if="group.label"
            class="flex items-center gap-3 w-full px-3 py-2 text-xs font-mono uppercase tracking-widest text-white/40 hover:text-white/70 transition-colors"
            @click="toggleSubmenu(group)"
          >
            <component :is="group.icon" class="w-4 h-4" />
            <span>{{ group.label }}</span>
            <svg
              class="w-3 h-3 ml-auto transition-transform duration-200"
              :class="isSubmenuOpen(group) ? 'rotate-90' : ''"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M4 2l4 4-4 4" />
            </svg>
          </button>

          <!-- Items -->
          <div
            :class="group.label ? 'overflow-hidden transition-all duration-200' : ''"
            :style="group.label && !isSubmenuOpen(group) ? 'max-height: 0; opacity: 0' : ''"
          >
            <button
              v-for="item in group.items"
              :key="item.label"
              class="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-body transition-all duration-200 relative"
              :class="isActive(item)
                ? 'text-white bg-canyon/20'
                : 'text-white/60 hover:text-white hover:bg-white/5'"
              @click="navigate(item)"
            >
              <!-- Active indicator -->
              <span
                v-if="isActive(item)"
                class="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-canyon rounded-r-full"
              ></span>
              <component :is="item.icon" class="w-5 h-5 flex-shrink-0" />
              <span>{{ item.label }}</span>
            </button>
          </div>
        </template>
      </nav>

      <!-- User info + logout -->
      <div class="border-t border-white/10 p-4">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-8 h-8 rounded-full bg-canyon/30 text-canyon flex items-center justify-center text-sm font-semibold font-body">
            {{ (store.fullName || 'A')[0] }}
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-white text-sm font-body truncate">{{ store.fullName }}</p>
            <p class="text-white/40 text-xs font-body">Admin</p>
          </div>
        </div>
        <button
          class="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm font-body text-white/40 hover:text-red-400 hover:bg-white/5 transition-colors"
          @click="handleLogout"
        >
          <ArrowLeftEndOnRectangleIcon class="w-4 h-4" />
          Keluar
        </button>
      </div>
    </aside>

    <!-- Content area -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- Topbar mobile -->
      <header class="md:hidden bg-white border-b border-granite/10 h-14 flex items-center px-4">
        <button class="text-forest p-1" @click="sidebarOpen = true">
          <Bars3Icon class="w-6 h-6" />
        </button>
        <span class="ml-3 text-forest font-display font-bold text-sm">HICFEST.admin</span>
      </header>

      <!-- Page content -->
      <main class="flex-1 p-4 sm:p-6 lg:p-8">
        <slot />
      </main>
    </div>
  </div>
</template>
