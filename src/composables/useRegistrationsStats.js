import { ref } from 'vue'
import { supabase } from '../lib/supabase.js'

export function useRegistrationsStats() {
  const stats = ref({ total: 0, paid: 0, revenue: 0 })
  const categoryBreakdown = ref([])
  const registrationsPerDay = ref([])
  const loading = ref(false)
  const error = ref(null)

  async function fetchStats() {
    loading.value = true
    error.value = null

    try {
      const { data: dashboardStats, error: e1 } = await supabase.rpc('get_dashboard_stats')
      if (e1) throw e1

      const { data: breakdown, error: e2 } = await supabase.rpc('get_category_breakdown')
      if (e2) throw e2

      const { data: perDay, error: e3 } = await supabase.rpc('get_registrations_per_day', { days: 30 })
      if (e3) throw e3

      stats.value = {
        total: dashboardStats.total_registrations,
        paid: dashboardStats.total_paid,
        revenue: dashboardStats.total_revenue,
      }
      categoryBreakdown.value = breakdown || []
      registrationsPerDay.value = perDay || []
    } catch (err) {
      console.error('fetchStats error:', err)
      error.value = 'Gagal memuat statistik'
    } finally {
      loading.value = false
    }
  }

  return { stats, categoryBreakdown, registrationsPerDay, loading, error, fetchStats }
}
