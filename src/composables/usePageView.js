import { supabase } from '../lib/supabase.js'

function getSessionId() {
  let id = sessionStorage.getItem('hicfest_session_id')
  if (!id) {
    id = crypto.randomUUID()
    sessionStorage.setItem('hicfest_session_id', id)
  }
  return id
}

export function usePageView() {
  function record(path) {
    const sessionId = getSessionId()
    supabase.from('page_views').insert({
      path,
      session_id: sessionId,
      referrer: document.referrer || null,
    }).then(() => {}).catch(() => {})
  }

  return { record }
}
