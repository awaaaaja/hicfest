<script setup>
import { onMounted } from 'vue'
import { useSiteSettings } from '../../composables/useSiteSettings.js'

const { settings, fetchSettings } = useSiteSettings()

onMounted(() => {
  fetchSettings()
})
</script>

<template>
  <footer class="bg-forest text-white/70">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div>
          <h4 class="text-white font-display text-lg font-semibold mb-4">HICFEST 2026</h4>
          <p class="text-sm leading-relaxed">
            Harau International Climbing Festival
          </p>
          <p v-if="settings.contact_address" class="text-sm mt-3 text-white/50">
            {{ settings.contact_address }}
          </p>
        </div>
        <div>
          <h4 class="text-white font-display text-lg font-semibold mb-4">Kontak</h4>
          <ul class="space-y-2 text-sm">
            <li v-if="settings.contact_phone_1">Telepon: {{ settings.contact_phone_1 }}</li>
            <li v-if="settings.contact_phone_2">Telepon: {{ settings.contact_phone_2 }}</li>
            <li v-if="settings.contact_email">Email: {{ settings.contact_email }}</li>
            <li v-if="settings.social_instagram">IG: {{ settings.social_instagram }}</li>
          </ul>
        </div>
        <div>
          <h4 class="text-white font-display text-lg font-semibold mb-4">Tautan</h4>
          <ul class="space-y-2 text-sm">
            <li><router-link to="/" class="hover:text-white transition-colors">Beranda</router-link></li>
            <li><router-link to="/daftar" class="hover:text-white transition-colors">Daftar</router-link></li>
            <li><router-link to="/status" class="hover:text-white transition-colors">Status Pendaftaran</router-link></li>
            <li><router-link to="/admin/login" class="hover:text-white/40 transition-colors">Admin</router-link></li>
          </ul>
        </div>
      </div>
      <div class="border-t border-white/10 mt-8 pt-8 text-center text-sm">
        &copy; 2026 HICFEST. All rights reserved.
      </div>
    </div>
  </footer>
</template>
