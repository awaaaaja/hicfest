import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const isAdmin = ref(false)
  const fullName = ref('')
  const loading = ref(true)
  const error = ref(null)

  function $reset() {
    user.value = null
    isAdmin.value = false
    fullName.value = ''
    loading.value = false
    error.value = null
  }

  return { user, isAdmin, fullName, loading, error, $reset }
})
