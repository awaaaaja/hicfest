import { ref, onMounted } from 'vue'
import { supabase } from '../lib/supabase.js'

export function useSiteMedia(key) {
  const url = ref(`/placeholders/${key}.svg`)
  const alt = ref('')

  onMounted(async () => {
    try {
      const { data } = await supabase
        .from('site_media')
        .select('url, alt_text')
        .eq('key', key)
        .maybeSingle()
      if (data?.url) {
        url.value = data.url
        alt.value = data.alt_text || ''
      }
    } catch {
      // Fallback placeholder sudah di-set di awal
    }
  })

  return { url, alt }
}

export async function uploadSiteMedia(key, file, altText) {
  const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']
  if (!validTypes.includes(file.type)) throw new Error('Format file harus JPG, PNG, WebP, atau SVG')
  if (file.size > 5 * 1024 * 1024) throw new Error('Ukuran file maksimal 5 MB')

  const ext = file.name.split('.').pop()
  const path = `${key}.${ext}`

  const { error: uploadError } = await supabase.storage
    .from('site-media')
    .upload(path, file, { upsert: true })
  if (uploadError) throw uploadError

  const { data: { publicUrl } } = supabase.storage
    .from('site-media')
    .getPublicUrl(path)

  const { error: upsertError } = await supabase
    .from('site_media')
    .upsert({ key, url: publicUrl, alt_text: altText || '', updated_at: new Date().toISOString() }, { onConflict: 'key' })
  if (upsertError) throw upsertError

  return publicUrl
}
