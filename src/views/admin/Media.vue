<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from '../../lib/supabase.js'
import AdminLayout from '../../components/admin/AdminLayout.vue'
import MediaUploader from '../../components/admin/MediaUploader.vue'
import { MEDIA_KEYS } from '../../constants/mediaKeys.js'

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
            <MediaUploader
              v-for="key in section.keys"
              :key="key"
              :media-key="key"
              :current-url="mediaData[key]?.url"
              :current-alt="mediaData[key]?.alt_text"
              @saved="onSaved"
            />
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>
