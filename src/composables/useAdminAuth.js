import { supabase } from '../lib/supabase.js'
import { useAuthStore } from '../store/auth.js'

async function queryAdmin(userId) {
  const { data, error } = await supabase
    .from('admins')
    .select('id, full_name, role')
    .eq('id', userId)
    .maybeSingle()

  if (error) {
    console.error('admin query error:', error)
    return { error: 'Gagal memeriksa hak akses, coba lagi nanti' }
  }

  if (!data) return { error: 'Akun tidak memiliki akses admin' }

  return { admin: data }
}

export async function restoreSession() {
  const store = useAuthStore()
  store.loading = true

  const { data: { session } } = await supabase.auth.getSession()

  if (!session) {
    store.loading = false
    return
  }

  store.user = session.user

  const result = await queryAdmin(session.user.id)

  if (result.error) {
    if (result.error === 'Akun tidak memiliki akses admin') {
      await supabase.auth.signOut()
      store.user = null
    }
    store.loading = false
    return
  }

  store.isAdmin = true
  store.fullName = result.admin.full_name
  store.loading = false
}

export function useAdminAuth() {
  const store = useAuthStore()

  async function signIn(email, password) {
    store.loading = true
    store.error = null

    const { data, error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      store.loading = false
      if (error.message.includes('Invalid login credentials')) {
        store.error = 'Email atau password salah'
      } else {
        store.error = 'Gagal masuk, silakan coba lagi'
      }
      return false
    }

    store.user = data.user

    const result = await queryAdmin(data.user.id)

    if (result.error) {
      await supabase.auth.signOut()
      store.user = null
      store.isAdmin = false
      store.loading = false
      store.error = result.error
      return false
    }

    store.isAdmin = true
    store.fullName = result.admin.full_name
    store.loading = false
    return true
  }

  async function signOut() {
    await supabase.auth.signOut()
    store.$reset()
  }

  return { signIn, signOut }
}
