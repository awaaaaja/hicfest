<script setup>
import { ref } from 'vue'
import { supabase } from '../../lib/supabase.js'

const props = defineProps({
  mediaKey: { type: String, required: true },
  currentUrl: { type: String, default: null },
  currentAlt: { type: String, default: '' },
})

const emit = defineEmits(['saved'])

const uploading = ref(false)
const progress = ref(0)
const success = ref(false)
const error = ref(null)
const altText = ref(props.currentAlt)
const previewUrl = ref(props.currentUrl || `/placeholders/${props.mediaKey}.svg`)

async function handleFile(e) {
  const file = e.target.files?.[0]
  if (!file) return

  error.value = null

  const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']
  if (!validTypes.includes(file.type)) {
    error.value = 'Format file harus JPG, PNG, WebP, atau SVG'
    return
  }
  if (file.size > 5 * 1024 * 1024) {
    error.value = 'Ukuran file maksimal 5 MB'
    return
  }

  uploading.value = true
  progress.value = 0
  success.value = false

  try {
    const ext = file.name.split('.').pop()
    const path = `${props.mediaKey}.${ext}`

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('site-media')
      .upload(path, file, { upsert: true })

    if (uploadError) throw uploadError

    const { data: { publicUrl } } = supabase.storage
      .from('site-media')
      .getPublicUrl(path)

    const { error: upsertError } = await supabase
      .from('site_media')
      .upsert({
        key: props.mediaKey,
        url: publicUrl,
        alt_text: altText.value,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'key' })

    if (upsertError) throw upsertError

    progress.value = 100
    previewUrl.value = publicUrl
    success.value = true
    setTimeout(() => { success.value = false }, 2500)
    emit('saved', { key: props.mediaKey, url: publicUrl })
  } catch (err) {
    console.error('upload error:', err)
    error.value = 'Gagal mengupload, coba lagi'
  } finally {
    uploading.value = false
  }
}

async function updateAlt() {
  await supabase
    .from('site_media')
    .upsert({
      key: props.mediaKey,
      url: previewUrl.value !== `/placeholders/${props.mediaKey}.svg` ? previewUrl.value : null,
      alt_text: altText.value,
    }, { onConflict: 'key' })
}
</script>

<template>
  <div class="bg-white rounded-xl border border-granite/10 p-4">
    <div class="flex flex-col sm:flex-row gap-4">
      <!-- Preview -->
      <div class="w-full sm:w-32 h-24 sm:h-20 rounded-lg overflow-hidden bg-limestone flex-shrink-0">
        <img
          :src="previewUrl"
          :alt="altText"
          class="w-full h-full object-cover"
          @error="previewUrl = `/placeholders/${mediaKey}.svg`"
        />
      </div>

      <div class="flex-1 min-w-0">
        <p class="text-sm font-body font-semibold text-forest truncate">{{ mediaKey.replace(/_/g, ' ') }}</p>

        <!-- Alt text -->
        <input
          v-model="altText"
          type="text"
          placeholder="Teks alternatif gambar"
          class="w-full mt-1.5 px-3 py-1.5 rounded-lg border border-granite/20 font-body text-xs outline-none focus:border-canyon transition-colors"
          @blur="updateAlt"
        />

        <!-- Upload -->
        <div class="mt-2 flex items-center gap-2">
          <label class="relative cursor-pointer">
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.webp,.svg"
              class="sr-only"
              :disabled="uploading"
              @change="handleFile"
            />
            <span
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-body font-semibold transition-colors"
              :class="uploading ? 'bg-granite/20 text-granite/50 cursor-not-allowed' : 'bg-forest/10 text-forest hover:bg-forest/20 cursor-pointer'"
            >
              {{ uploading ? 'Uploading...' : 'Upload' }}
            </span>
          </label>

          <!-- Progress bar -->
          <div v-if="uploading" class="flex-1 h-1.5 bg-granite/10 rounded-full overflow-hidden">
            <div class="h-full bg-canyon rounded-full transition-all duration-300" :style="{ width: progress + '%' }"></div>
          </div>

          <!-- Success check -->
          <svg v-if="success" v-motion :initial="{ scale: 0 }" :visible="{ scale: 1 }" class="w-5 h-5 text-green-500 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
          </svg>
        </div>

        <!-- Error -->
        <p v-if="error" class="mt-1 text-xs text-red-500 font-body">{{ error }}</p>
      </div>
    </div>
  </div>
</template>
