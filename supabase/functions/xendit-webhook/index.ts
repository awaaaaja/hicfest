import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

serve(async (req) => {
  // Verifikasi callback token SEBELUM baca body
  const callbackToken = Deno.env.get('XENDIT_CALLBACK_TOKEN')
  const receivedToken = req.headers.get('x-callback-token')

  if (!callbackToken || receivedToken !== callbackToken) {
    return new Response('Unauthorized', { status: 401 })
  }

  try {
    const body = await req.json()
    const registrationCode = body.external_id
    const xenditStatus = body.status

    if (!registrationCode) {
      return new Response('Missing external_id', { status: 400 })
    }

    // Map status Xendit → internal
    let internalStatus: string | null = null
    if (xenditStatus === 'PAID') {
      internalStatus = 'paid'
    } else if (xenditStatus === 'EXPIRED') {
      internalStatus = 'expired'
    }

    if (!internalStatus) {
      return new Response('OK - status tidak diproses', { status: 200 })
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, serviceRoleKey)

    const updateData: Record<string, string> = { status: internalStatus }
    if (internalStatus === 'paid') {
      updateData.paid_at = new Date().toISOString()
    }

    const { error } = await supabase
      .from('registrations')
      .update(updateData)
      .eq('registration_code', registrationCode)

    if (error) {
      console.error('xendit-webhook update error:', error)
      return new Response('Internal Server Error', { status: 500 })
    }

    return new Response('OK', { status: 200 })
  } catch (err) {
    console.error('xendit-webhook error:', err)
    return new Response('Internal Server Error', { status: 500 })
  }
})
