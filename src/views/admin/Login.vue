<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../store/auth.js'
import { useAdminAuth } from '../../composables/useAdminAuth.js'
import { EyeIcon, EyeSlashIcon } from '@heroicons/vue/24/outline'

const router = useRouter()
const store = useAuthStore()
const { signIn } = useAdminAuth()

const email = ref('')
const password = ref('')
const showPassword = ref(false)

async function handleSubmit() {
  if (!email.value || !password.value) {
    store.error = 'Email dan password wajib diisi'
    return
  }

  const success = await signIn(email.value, password.value)
  if (success) {
    router.replace('/admin/dashboard')
  }
}
</script>

<template>
  <div class="min-h-screen bg-limestone flex items-center justify-center px-4">
    <div
      v-motion
      :initial="{ opacity: 0, y: 30 }"
      :visible="{ opacity: 1, y: 0 }"
      class="w-full max-w-sm"
    >
      <div class="text-center mb-8">
        <router-link to="/" class="text-forest font-display font-bold text-2xl tracking-tight">
          HICFEST<span class="text-canyon">.</span>admin
        </router-link>
        <p class="text-granite/50 font-body text-sm mt-2">Masuk ke panel admin</p>
      </div>

      <form @submit.prevent="handleSubmit" class="bg-white rounded-2xl shadow-sm p-6 sm:p-8">
        <div class="space-y-5">
          <div>
            <label class="block text-sm font-body font-semibold text-forest mb-1.5">Email</label>
            <input
              v-model="email"
              type="email"
              autocomplete="email"
              placeholder="admin@hicfest.com"
              class="w-full px-4 py-2.5 rounded-lg border border-granite/20 font-body text-sm outline-none focus:border-canyon focus:ring-1 focus:ring-canyon/30 transition-colors"
            />
          </div>

          <div>
            <label class="block text-sm font-body font-semibold text-forest mb-1.5">Password</label>
            <div class="relative">
              <input
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password"
                placeholder="••••••••"
                class="w-full px-4 py-2.5 pr-10 rounded-lg border border-granite/20 font-body text-sm outline-none focus:border-canyon focus:ring-1 focus:ring-canyon/30 transition-colors"
              />
              <button
                type="button"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-granite/40 hover:text-granite"
                @click="showPassword = !showPassword"
              >
                <EyeIcon v-if="!showPassword" class="w-4 h-4" />
                <EyeSlashIcon v-else class="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <!-- Error -->
        <div
          v-if="store.error"
          class="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm font-body"
        >
          {{ store.error }}
        </div>

        <button
          type="submit"
          :disabled="store.loading"
          class="w-full mt-6 bg-forest hover:bg-forest/90 disabled:bg-forest/50 text-white font-body font-semibold py-2.5 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
        >
          <svg v-if="store.loading" class="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <span v-else>Masuk</span>
        </button>
      </form>
    </div>
  </div>
</template>
