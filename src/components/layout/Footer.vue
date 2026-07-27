<script setup>
import { onMounted } from 'vue'
import { useSiteSettings } from '../../composables/useSiteSettings.js'

const { settings, fetchSettings } = useSiteSettings()

onMounted(() => {
  fetchSettings()
})
</script>

<template>
  <footer class="bg-gradient-to-b from-forest-800 to-forest-900 text-white/70">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
        <div class="lg:col-span-1">
          <div class="flex items-center gap-2.5 mb-4">
            <svg class="w-7 h-7" viewBox="0 0 32 32" fill="none">
              <path d="M16 6L8 13v6l8 7 8-7v-6l-8-7z" fill="#E8630C"/>
            </svg>
            <span class="text-white font-display text-lg font-bold">HICFEST</span>
          </div>
          <p class="text-sm leading-relaxed text-white/50">
            Harau International Climbing Festival · 3–7 November 2026
          </p>
          <p v-if="settings.contact_address" class="text-sm mt-3 text-white/40 flex items-start gap-2">
            <svg class="w-4 h-4 mt-0.5 shrink-0 text-canyon/60" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            {{ settings.contact_address }}
          </p>
        </div>

        <div>
          <h4 class="text-white font-display text-base font-semibold mb-5">Program</h4>
          <ul class="space-y-3 text-sm">
            <li><a href="#program-event" class="text-white/50 hover:text-white transition-colors duration-200">Climbing Competition</a></li>
            <li><a href="#program-event" class="text-white/50 hover:text-white transition-colors duration-200">Fun Climbing</a></li>
            <li><a href="#program-event" class="text-white/50 hover:text-white transition-colors duration-200">Slackline</a></li>
            <li><a href="#program-event" class="text-white/50 hover:text-white transition-colors duration-200">Food Festival</a></li>
            <li><a href="#program-event" class="text-white/50 hover:text-white transition-colors duration-200">Outdoor Expo</a></li>
          </ul>
        </div>

        <div>
          <h4 class="text-white font-display text-base font-semibold mb-5">Info</h4>
          <ul class="space-y-3 text-sm">
            <li><router-link to="/" class="text-white/50 hover:text-white transition-colors duration-200">Beranda</router-link></li>
            <li><router-link to="/daftar" class="text-white/50 hover:text-white transition-colors duration-200">Daftar</router-link></li>
            <li><router-link to="/status" class="text-white/50 hover:text-white transition-colors duration-200">Status Pendaftaran</router-link></li>
            <li><router-link to="/admin/login" class="text-white/30 hover:text-white/50 transition-colors duration-200">Admin</router-link></li>
          </ul>
        </div>

        <div>
          <h4 class="text-white font-display text-base font-semibold mb-5">Kontak</h4>
          <ul class="space-y-3 text-sm">
            <li v-if="settings.contact_phone_1" class="flex items-center gap-2">
              <svg class="w-4 h-4 text-canyon/60 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              <span class="text-white/50">{{ settings.contact_phone_1 }}</span>
            </li>
            <li v-if="settings.contact_phone_2" class="flex items-center gap-2">
              <svg class="w-4 h-4 text-canyon/60 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              <span class="text-white/50">{{ settings.contact_phone_2 }}</span>
            </li>
            <li v-if="settings.contact_email" class="flex items-center gap-2">
              <svg class="w-4 h-4 text-canyon/60 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              <span class="text-white/50">{{ settings.contact_email }}</span>
            </li>
            <li v-if="settings.social_instagram" class="flex items-center gap-2">
              <svg class="w-4 h-4 text-canyon/60 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M5.25 2.25h13.5A3 3 0 0122 5.25v13.5a3 3 0 01-3 3H5.25a3 3 0 01-3-3V5.25a3 3 0 013-3zM16.5 7.5h.008v.008H16.5V7.5zm-2.25 4.5a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z"/></svg>
              <span class="text-white/50">{{ settings.social_instagram }}</span>
            </li>
          </ul>
        </div>
      </div>
      <div class="border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <p class="text-white/30">&copy; 2026 HICFEST. All rights reserved.</p>
        <div class="flex items-center gap-4 text-white/30">
          <a href="#" class="hover:text-white/60 transition-colors">Kebijakan Privasi</a>
          <span class="w-px h-3 bg-white/10"></span>
          <a href="#" class="hover:text-white/60 transition-colors">Syarat & Ketentuan</a>
        </div>
      </div>
    </div>
  </footer>
</template>
