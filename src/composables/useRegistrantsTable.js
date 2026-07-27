import { ref, computed } from 'vue'
import { supabase } from '../lib/supabase.js'

export function useRegistrantsTable() {
  const registrants = ref([])
  const loading = ref(false)
  const error = ref(null)
  const search = ref('')
  const statusFilter = ref('')
  const categoryFilter = ref('')
  const page = ref(1)
  const pageSize = 20
  const totalCount = ref(0)

  const totalPages = computed(() => Math.max(1, Math.ceil(totalCount.value / pageSize)))

  async function fetchRegistrants() {
    loading.value = true
    error.value = null

    try {
      let query = supabase
        .from('registrations')
        .select('id, registration_code, full_name, email, phone, city, category, status, amount, xendit_invoice_url, emergency_contact, created_at, paid_at', { count: 'exact' })

      if (search.value) {
        const s = search.value.trim()
        query = query.or(`full_name.ilike.%${s}%,email.ilike.%${s}%,registration_code.ilike.%${s}%`)
      }
      if (statusFilter.value) {
        query = query.eq('status', statusFilter.value)
      }
      if (categoryFilter.value) {
        query = query.eq('category', categoryFilter.value)
      }

      const from = (page.value - 1) * pageSize
      const to = from + pageSize - 1

      const { data, count, error: err } = await query
        .order('created_at', { ascending: false })
        .range(from, to)

      if (err) throw err

      registrants.value = data || []
      if (count !== null) totalCount.value = count
    } catch (err) {
      console.error('fetchRegistrants error:', err)
      error.value = 'Gagal memuat data pendaftar'
    } finally {
      loading.value = false
    }
  }

  function setSearch(val) {
    search.value = val
    page.value = 1
    fetchRegistrants()
  }

  function setStatusFilter(val) {
    statusFilter.value = val
    page.value = 1
    fetchRegistrants()
  }

  function setCategoryFilter(val) {
    categoryFilter.value = val
    page.value = 1
    fetchRegistrants()
  }

  function goToPage(p) {
    if (p < 1 || p > totalPages.value) return
    page.value = p
    fetchRegistrants()
  }

  function exportCSV() {
    const headers = ['Kode Pendaftaran', 'Nama Lengkap', 'Email', 'No. HP', 'Kota', 'Kategori', 'Status', 'Jumlah', 'Kontak Darurat', 'Tanggal Daftar', 'Tanggal Bayar']
    const rows = registrants.value.map(r => [
      r.registration_code,
      r.full_name,
      r.email,
      r.phone,
      r.city,
      r.category.replace(/_/g, ' '),
      r.status,
      r.amount,
      r.emergency_contact,
      r.created_at ? new Date(r.created_at).toLocaleDateString('id-ID') : '',
      r.paid_at ? new Date(r.paid_at).toLocaleDateString('id-ID') : '',
    ])

    const csv = [headers.join(','), ...rows.map(r => r.map(c => `"${c}"`).join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `pendaftar-hicfest-${new Date().toISOString().slice(0, 10)}.csv`
    link.click()
    URL.revokeObjectURL(link.href)
  }

  return {
    registrants, loading, error, search, statusFilter, categoryFilter,
    page, totalPages, totalCount, fetchRegistrants,
    setSearch, setStatusFilter, setCategoryFilter, goToPage, exportCSV,
  }
}
