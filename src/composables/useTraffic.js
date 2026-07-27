import { ref } from 'vue'
import { supabase } from '../lib/supabase.js'

export function useTraffic() {
  const summary = ref({ totalVisits: 0, uniqueSessions: 0 })
  const pageViewsPerDay = ref([])
  const topPages = ref([])
  const loading = ref(false)
  const error = ref(null)
  const days = ref(7)

  async function fetchTraffic() {
    loading.value = true
    error.value = null

    try {
      const { data: summaryData, error: e1 } = await supabase.rpc('get_traffic_summary', { days: days.value })
      if (e1) throw e1

      const { data: perDay, error: e2 } = await supabase.rpc('get_page_views_per_day', { days: days.value })
      if (e2) throw e2

      const { data: pages, error: e3 } = await supabase.rpc('get_top_pages', { days: days.value })
      if (e3) throw e3

      summary.value = {
        totalVisits: summaryData.total_visits,
        uniqueSessions: summaryData.unique_sessions,
      }
      pageViewsPerDay.value = perDay || []
      topPages.value = pages || []
    } catch (err) {
      console.error('fetchTraffic error:', err)
      error.value = 'Gagal memuat data traffic'
    } finally {
      loading.value = false
    }
  }

  function setDays(val) {
    days.value = val
    fetchTraffic()
  }

  return { summary, pageViewsPerDay, topPages, loading, error, days, fetchTraffic, setDays }
}
