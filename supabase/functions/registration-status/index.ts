import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

serve(async (req) => {
  try {
    const url = new URL(req.url)
    const code = url.searchParams.get('code')

    if (!code) {
      return new Response(JSON.stringify({ error: 'Kode pendaftaran wajib diisi' }), { status: 400 })
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, serviceRoleKey)

    const { data, error } = await supabase
      .from('registrations')
      .select('registration_code, full_name, category, status, xendit_invoice_url, created_at')
      .eq('registration_code', code)
      .maybeSingle()

    if (error) {
      console.error('registration-status error:', error)
      return new Response(JSON.stringify({ error: 'Terjadi kesalahan, silakan coba lagi' }), { status: 500 })
    }

    if (!data) {
      return new Response(JSON.stringify({ error: 'Kode pendaftaran tidak ditemukan, periksa kembali' }), { status: 404 })
    }

    return new Response(JSON.stringify(data), {
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (err) {
    console.error('registration-status error:', err)
    return new Response(JSON.stringify({ error: 'Terjadi kesalahan, silakan coba lagi' }), { status: 500 })
  }
})
