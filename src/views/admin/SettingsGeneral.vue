<script setup>
import { ref, onMounted } from 'vue'
import { useSiteSettings } from '../../composables/useSiteSettings.js'
import AdminLayout from '../../components/admin/AdminLayout.vue'

const { settings, loading, error, fetchSettings, saveSettings } = useSiteSettings()
const saving = ref(false)
const success = ref(false)

const form = ref({
  contact_address: '',
  contact_phone_1: '',
  contact_phone_2: '',
  contact_email: '',
  social_instagram: '',
})

onMounted(async () => {
  await fetchSettings()
  form.value = { ...settings.value }
})

async function save() {
  saving.value = true
  success.value = false
  await saveSettings(form.value)
  saving.value = false
  if (!error.value) {
    success.value = true
    setTimeout(() => { success.value = false }, 3000)
  }
}
</script>

<template>
  <AdminLayout>
    <div v-motion :initial="{ opacity: 0 }" :visible="{ opacity: 1 }">
      <h1 class="text-2xl font-display font-bold text-forest">Pengaturan Umum</h1>
      <p class="text-granite/50 font-body text-sm mt-1">Kontak & info yang tampil di footer</p>

      <div class="max-w-lg mt-6">
        <div class="bg-white rounded-xl border border-granite/10 p-6">
          <div v-if="loading" class="space-y-4">
            <div v-for="i in 5" :key="i" class="h-14 bg-granite/5 rounded animate-pulse"></div>
          </div>

          <div v-else class="space-y-4">
            <div>
              <label class="block text-sm font-body font-semibold text-forest mb-1.5">Alamat Sekretariat</label>
              <textarea
                v-model="form.contact_address"
                rows="2"
                class="w-full px-3 py-2 rounded-lg border border-granite/20 font-body text-sm outline-none focus:border-canyon transition-colors resize-none"
              ></textarea>
            </div>
            <div>
              <label class="block text-sm font-body font-semibold text-forest mb-1.5">Telepon 1</label>
              <input
                v-model="form.contact_phone_1"
                type="text"
                class="w-full px-3 py-2 rounded-lg border border-granite/20 font-body text-sm outline-none focus:border-canyon transition-colors"
              />
            </div>
            <div>
              <label class="block text-sm font-body font-semibold text-forest mb-1.5">Telepon 2</label>
              <input
                v-model="form.contact_phone_2"
                type="text"
                class="w-full px-3 py-2 rounded-lg border border-granite/20 font-body text-sm outline-none focus:border-canyon transition-colors"
              />
            </div>
            <div>
              <label class="block text-sm font-body font-semibold text-forest mb-1.5">Email</label>
              <input
                v-model="form.contact_email"
                type="email"
                class="w-full px-3 py-2 rounded-lg border border-granite/20 font-body text-sm outline-none focus:border-canyon transition-colors"
              />
            </div>
            <div>
              <label class="block text-sm font-body font-semibold text-forest mb-1.5">Instagram</label>
              <input
                v-model="form.social_instagram"
                type="text"
                placeholder="@hicfest"
                class="w-full px-3 py-2 rounded-lg border border-granite/20 font-body text-sm outline-none focus:border-canyon transition-colors"
              />
            </div>
          </div>

          <div v-if="error" class="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm font-body">
            {{ error }}
          </div>

          <div v-if="success" v-motion :initial="{ opacity: 0, y: -10 }" :visible="{ opacity: 1, y: 0 }" class="mt-4 p-3 rounded-lg bg-green-50 border border-green-200 text-green-600 text-sm font-body flex items-center gap-2">
            <svg class="w-4 h-4" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
            Pengaturan berhasil disimpan
          </div>

          <button
            :disabled="saving || loading"
            class="mt-6 bg-forest hover:bg-forest/90 disabled:bg-forest/50 text-white font-body font-semibold py-2.5 px-6 rounded-lg transition-all text-sm"
            @click="save"
          >
            {{ saving ? 'Menyimpan...' : 'Simpan' }}
          </button>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>
