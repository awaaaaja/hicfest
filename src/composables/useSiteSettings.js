import { ref, onMounted } from 'vue'
import { supabase } from '../lib/supabase.js'

export function useSiteSettings() {
  const settings = ref({
    contact_address: '',
    contact_phone_1: '',
    contact_phone_2: '',
    contact_email: '',
    social_instagram: '',
  })
  const loading = ref(false)
  const error = ref(null)

  async function fetchSettings() {
    loading.value = true
    error.value = null
    try {
      const { data } = await supabase.from('site_settings').select('*')
      if (data) {
        const map = {}
        data.forEach(s => { map[s.key] = s.value })
        settings.value = { ...settings.value, ...map }
      }
    } catch (err) {
      console.error('fetchSettings error:', err)
      error.value = 'Gagal memuat pengaturan'
    } finally {
      loading.value = false
    }
  }

  async function saveSettings(updates) {
    loading.value = true
    error.value = null
    try {
      const entries = Object.entries(updates)
      for (const [key, value] of entries) {
        await supabase.from('site_settings').upsert({ key, value }, { onConflict: 'key' })
      }
      settings.value = { ...settings.value, ...updates }
    } catch (err) {
      console.error('saveSettings error:', err)
      error.value = 'Gagal menyimpan pengaturan'
    } finally {
      loading.value = false
    }
  }

  return { settings, loading, error, fetchSettings, saveSettings }
}
