<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from '../../lib/supabase.js'
import AdminLayout from '../../components/admin/AdminLayout.vue'
import MediaUploader from '../../components/admin/MediaUploader.vue'
import { MEDIA_KEYS } from '../../constants/mediaKeys.js'

const NEEDS_ORIGINAL = new Set([
  MEDIA_KEYS.VERTICAL_WARRIOR_POSTER,
  MEDIA_KEYS.VENUE_MAP,
  MEDIA_KEYS.LOGO_FPTI,
  MEDIA_KEYS.LOGO_PEMPROV_SUMBAR,
  MEDIA_KEYS.LOGO_FPTI_SUMBAR,
  MEDIA_KEYS.LOGO_UIAA,
])

const mediaData = ref({})
const loading = ref(true)

const sections = [
  { label: 'Hero & Tentang', keys: [MEDIA_KEYS.HERO_BACKGROUND, MEDIA_KEYS.ABOUT_HARAU_IMAGE] },
  { label: 'Program', keys: [MEDIA_KEYS.PROGRAM_CLIMBING_COMPETITION, MEDIA_KEYS.PROGRAM_FUN_CLIMBING, MEDIA_KEYS.PROGRAM_SLACKLINE, MEDIA_KEYS.PROGRAM_FOOD_FESTIVAL, MEDIA_KEYS.PROGRAM_OUTDOOR_EXPO, MEDIA_KEYS.PROGRAM_TALK_SHOW] },
  { label: 'Vertical Warrior', keys: [MEDIA_KEYS.VERTICAL_WARRIOR_POSTER] },
  { label: 'Budaya', keys: [MEDIA_KEYS.CULTURE_WALKING_TOUR, MEDIA_KEYS.CULTURE_PERFORMANCE] },
  { label: 'Venue', keys: [MEDIA_KEYS.VENUE_MAP, MEDIA_KEYS.VENUE_CAMP_1, MEDIA_KEYS.VENUE_CAMP_2, MEDIA_KEYS.VENUE_CAMP_3] },
  { label: 'Logo Dukungan', keys: [MEDIA_KEYS.LOGO_FPTI, MEDIA_KEYS.LOGO_PEMPROV_SUMBAR, MEDIA_KEYS.LOGO_FPTI_SUMBAR, MEDIA_KEYS.LOGO_UIAA] },
]

onMounted(async () => {
  const { data } = await supabase.from('site_media').select('key, url, alt_text')
  if (data) {
    data.forEach(item => {
      mediaData.value[item.key] = { url: item.url, alt_text: item.alt_text || '' }
    })
  }
  loading.value = false
})

function onSaved({ key, url }) {
  if (!mediaData.value[key]) mediaData.value[key] = {}
  mediaData.value[key].url = url
}
</script>

<template>
  <AdminLayout>
    <div v-motion :initial="{ opacity: 0 }" :visible="{ opacity: 1 }">
      <h1 class="text-2xl font-display font-bold text-forest">Kelola Media</h1>
      <p class="text-granite/50 font-body text-sm mt-1">Upload & ganti gambar situs</p>

      <div v-if="loading" class="mt-6 space-y-3">
        <div v-for="i in 4" :key="i" class="h-24 bg-granite/5 rounded animate-pulse"></div>
      </div>

      <div v-else class="mt-6 space-y-8">
        <div v-for="section in sections" :key="section.label">
          <h3 class="text-sm font-mono uppercase tracking-wider text-granite/50 mb-3">{{ section.label }}</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div v-for="key in section.keys" :key="key" class="relative">
              <span
                v-if="NEEDS_ORIGINAL.has(key) && !mediaData[key]?.url"
                class="absolute -top-1.5 -right-1.5 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-mono uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200 shadow-sm"
              >
                <svg class="w-2.5 h-2.5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>
                Perlu foto asli
              </span>
              <MediaUploader
                :media-key="key"
                :current-url="mediaData[key]?.url"
                :current-alt="mediaData[key]?.alt_text"
                @saved="onSaved"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>
