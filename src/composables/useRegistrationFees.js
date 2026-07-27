import { ref, onMounted } from 'vue'
import { supabase } from '../lib/supabase.js'

export function useRegistrationFees() {
  const fees = ref({})
  const loading = ref(true)
  const error = ref(null)

  async function fetchFees() {
    loading.value = true
    error.value = null

    try {
      const { data, error: err } = await supabase
        .from('registration_fees')
        .select('category, amount')

      if (err) throw err

      const feeMap = {}
      for (const row of data) {
        feeMap[row.category] = row.amount
      }
      fees.value = feeMap
    } catch (e) {
      error.value = 'Gagal memuat biaya pendaftaran'
      console.error('useRegistrationFees error:', e)
    } finally {
      loading.value = false
    }
  }

  onMounted(fetchFees)

  function formatFee(amount) {
    if (amount === undefined || amount === null) return ''
    return `Rp ${Intl.NumberFormat('id-ID').format(amount)}`
  }

  return { fees, loading, error, formatFee }
}
