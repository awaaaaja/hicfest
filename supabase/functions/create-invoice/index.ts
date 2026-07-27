import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

interface CreateInvoiceRequest {
  full_name: string
  email: string
  phone: string
  city: string
  category: 'bouldering' | 'ascending_the_rock' | 'speed_on_the_rock' | 'fun_competition'
  emergency_contact: string
}

const VALID_CATEGORIES = ['bouldering', 'ascending_the_rock', 'speed_on_the_rock', 'fun_competition']

function generateRegistrationCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = 'HICFEST26-'
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return code
}

serve(async (req) => {
  try {
    const body: CreateInvoiceRequest = await req.json()

    // Validasi server-side
    if (!body.full_name || body.full_name.length > 100) {
      return new Response(JSON.stringify({ error: 'Nama lengkap wajib diisi (maks. 100 karakter)' }), { status: 400 })
    }
    if (!body.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
      return new Response(JSON.stringify({ error: 'Format email tidak valid' }), { status: 400 })
    }
    if (!body.phone || !/^\+?\d{9,15}$/.test(body.phone.replace(/[\s-]/g, ''))) {
      return new Response(JSON.stringify({ error: 'Nomor HP tidak valid (9–15 digit)' }), { status: 400 })
    }
    if (!body.city) {
      return new Response(JSON.stringify({ error: 'Kota asal wajib diisi' }), { status: 400 })
    }
    if (!VALID_CATEGORIES.includes(body.category)) {
      return new Response(JSON.stringify({ error: 'Kategori tidak valid' }), { status: 400 })
    }
    if (!body.emergency_contact) {
      return new Response(JSON.stringify({ error: 'Kontak darurat wajib diisi' }), { status: 400 })
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, serviceRoleKey)

    // Cek rate-limit: maks 3x submit per email dalam 10 menit
    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000).toISOString()
    const { count: recentCount } = await supabase
      .from('registrations')
      .select('id', { count: 'exact', head: true })
      .eq('email', body.email)
      .gte('created_at', tenMinutesAgo)

    if (recentCount && recentCount >= 3) {
      return new Response(JSON.stringify({ error: 'Terlalu banyak percobaan pendaftaran dari email ini. Silakan coba lagi nanti.' }), { status: 429 })
    }

    // Lookup fee
    const { data: feeData, error: feeError } = await supabase
      .from('registration_fees')
      .select('amount')
      .eq('category', body.category)
      .single()

    if (feeError || !feeData) {
      return new Response(JSON.stringify({ error: 'Nominal pendaftaran untuk kategori ini belum tersedia, hubungi panitia' }), { status: 400 })
    }

    // Generate registration_code (dengan retry kalau collision)
    let registrationCode = generateRegistrationCode()
    for (let attempt = 0; attempt < 5; attempt++) {
      const { data: existing } = await supabase
        .from('registrations')
        .select('id')
        .eq('registration_code', registrationCode)
        .maybeSingle()

      if (!existing) break
      registrationCode = generateRegistrationCode()
    }

    // Insert row registrations
    const { data: registration, error: insertError } = await supabase
      .from('registrations')
      .insert({
        registration_code: registrationCode,
        full_name: body.full_name,
        email: body.email,
        phone: body.phone,
        city: body.city,
        category: body.category,
        emergency_contact: body.emergency_contact,
        amount: feeData.amount,
        status: 'pending',
      })
      .select('id, registration_code, amount, email, category')
      .single()

    if (insertError) {
      return new Response(JSON.stringify({ error: 'Gagal menyimpan pendaftaran, silakan coba lagi' }), { status: 500 })
    }

    // Call Xendit Invoice API
    const xenditSecretKey = Deno.env.get('XENDIT_SECRET_KEY')
    const successRedirectUrl = `${new URL(req.url).origin}/status?code=${registrationCode}`
    const failureRedirectUrl = `${new URL(req.url).origin}/status?code=${registrationCode}`

    let invoiceUrl: string | null = null
    let xenditInvoiceId: string | null = null

    if (xenditSecretKey) {
      const categoryLabel = body.category.replace(/_/g, ' ')
      const xenditBody = {
        external_id: registrationCode,
        amount: feeData.amount,
        payer_email: body.email,
        description: `Pendaftaran HICFEST 2026 - ${categoryLabel}`,
        success_redirect_url: successRedirectUrl,
        failure_redirect_url: failureRedirectUrl,
      }

      const xenditRes = await fetch('https://api.xendit.co/v2/invoices', {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${btoa(xenditSecretKey + ':')}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(xenditBody),
      })

      if (xenditRes.ok) {
        const xenditData = await xenditRes.json()
        invoiceUrl = xenditData.invoice_url
        xenditInvoiceId = xenditData.id
      } else {
        // Xendit API gagal → update status jadi failed, jangan biarkan pending tanpa invoice
        await supabase
          .from('registrations')
          .update({ status: 'failed' })
          .eq('id', registration.id)

        return new Response(JSON.stringify({ error: 'Gagal membuat invoice pembayaran, silakan coba lagi' }), { status: 502 })
      }
    }

    // Update dengan xendit IDs
    await supabase
      .from('registrations')
      .update({
        xendit_invoice_id: xenditInvoiceId,
        xendit_invoice_url: invoiceUrl,
      })
      .eq('id', registration.id)

    return new Response(
      JSON.stringify({
        registration_code: registrationCode,
        invoice_url: invoiceUrl,
      }),
      { headers: { 'Content-Type': 'application/json' } },
    )
  } catch (err) {
    console.error('create-invoice error:', err)
    return new Response(JSON.stringify({ error: 'Terjadi kesalahan server, silakan coba lagi' }), { status: 500 })
  }
})
