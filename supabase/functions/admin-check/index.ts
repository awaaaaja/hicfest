import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

serve(async (req) => {
  try {
    const authHeader = req.headers.get('Authorization')
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 })
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, serviceRoleKey)

    const token = authHeader.replace('Bearer ', '')
    const { data: { user }, error: userError } = await supabase.auth.getUser(token)

    if (userError || !user) {
      return new Response(JSON.stringify({ error: 'Invalid token' }), { status: 401 })
    }

    const { data: admin, error: adminError } = await supabase
      .from('admins')
      .select('id, full_name, role')
      .eq('id', user.id)
      .maybeSingle()

    if (adminError) {
      return new Response(JSON.stringify({ error: 'Database error' }), { status: 500 })
    }

    if (!admin) {
      return new Response(JSON.stringify({ isAdmin: false }), { status: 200 })
    }

    return new Response(JSON.stringify({ isAdmin: true, ...admin }), { status: 200 })
  } catch (err) {
    console.error('admin-check error:', err)
    return new Response(JSON.stringify({ error: 'Internal error' }), { status: 500 })
  }
})
