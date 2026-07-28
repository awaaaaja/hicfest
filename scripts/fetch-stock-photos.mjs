import { createClient } from '@supabase/supabase-js'
import { readFileSync, writeFileSync, mkdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import 'dotenv/config'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const TEMP_DIR = join(ROOT, '.stock-temp')
const LICENSES_PATH = join(ROOT, 'LICENSES.md')

const UNSPLASH_ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY
const SUPABASE_URL = process.env.VITE_SUPABASE_URL
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!UNSPLASH_ACCESS_KEY) { console.error('ERROR: UNSPLASH_ACCESS_KEY tidak diisi di .env.local'); process.exit(1) }
if (!SUPABASE_URL) { console.error('ERROR: VITE_SUPABASE_URL tidak diisi'); process.exit(1) }
if (!SUPABASE_SERVICE_ROLE_KEY) { console.error('ERROR: SUPABASE_SERVICE_ROLE_KEY tidak diisi'); process.exit(1) }

const STOCK_KEYS = [
  { key: 'hero_background',         query: 'granite cliff valley landscape indonesia',           kw: 'landscape wide',  w: 1600, h: 900 },
  { key: 'about_harau_image',       query: 'limestone canyon rice terrace tropical',             kw: 'landscape wide',  w: 1600, h: 900 },
  { key: 'program_climbing_competition', query: 'rock climbing competition outdoor athletes',    kw: 'landscape 4:3',   w: 1200, h: 900 },
  { key: 'program_fun_climbing',    query: 'rock climbing recreational beginner fun',            kw: 'landscape 4:3',   w: 1200, h: 900 },
  { key: 'program_slackline',       query: 'slackline highline mountain balance',                kw: 'landscape 4:3',   w: 1200, h: 900 },
  { key: 'program_food_festival',   query: 'street food market festival indonesia',              kw: 'landscape 4:3',   w: 1200, h: 900 },
  { key: 'program_outdoor_expo',    query: 'outdoor gear exhibition camping expo',               kw: 'landscape 4:3',   w: 1200, h: 900 },
  { key: 'program_talk_show',       query: 'conference talk stage audience workshop',            kw: 'landscape 4:3',   w: 1200, h: 900 },
  { key: 'vertical_warrior_poster', query: 'rock climber action extreme sport portrait',         kw: 'portrait',       w: 900,  h: 1200, orientation: 'portrait' },
  { key: 'culture_walking_tour',    query: 'trekking rice terrace nature trail walking',         kw: 'landscape 4:3',   w: 1200, h: 900 },
  { key: 'culture_performance',     query: 'traditional dance performance indonesia culture',    kw: 'landscape 4:3',   w: 1200, h: 900 },
  { key: 'venue_map',               query: 'topographic map mountain trail contour',             kw: 'landscape wide',  w: 1600, h: 900 },
  { key: 'venue_camp_1',            query: 'campsite valley tent mountain scenic',               kw: 'landscape wide',  w: 1600, h: 900 },
  { key: 'venue_camp_2',            query: 'camping outdoor tent nature landscape',              kw: 'landscape 4:3',   w: 1200, h: 900 },
  { key: 'venue_camp_3',            query: 'mountain camping adventure tent valley',             kw: 'landscape 4:3',   w: 1200, h: 900 },
  { key: 'logo_fpti',               query: 'indonesia sport federation logo emblem',             kw: 'square',         w: 400,  h: 400, orientation: 'squarish' },
  { key: 'logo_pemprov_sumbar',     query: 'indonesia government logo symbol',                   kw: 'square',         w: 400,  h: 400, orientation: 'squarish' },
  { key: 'logo_fpti_sumbar',        query: 'climbing organization logo badge',                   kw: 'square',         w: 400,  h: 400, orientation: 'squarish' },
  { key: 'logo_uiaa',               query: 'international climbing association logo',            kw: 'square',         w: 400,  h: 400, orientation: 'squarish' },
]

const sources = []

async function fetchPhoto(key, query, orientation = 'landscape') {
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=3&orientation=${orientation}&content_filter=high`
  const res = await fetch(url, {
    headers: { 'Authorization': `Client-ID ${UNSPLASH_ACCESS_KEY}` },
  })
  if (!res.ok) throw new Error(`Unsplash API ${res.status}: ${await res.text()}`)
  const data = await res.json()
  if (!data.results?.length) {
    console.warn(`  ⚠  No results for "${query}"`)
    return null
  }

  const photo = data.results[0]
  console.log(`  Selected: "${photo.alt_description || '(no desc)'}" by ${photo.user.name}`)
  return photo
}

async function downloadPhoto(photo, key, width, height) {
  const imgUrl = `${photo.urls.raw}&w=${width}&h=${height}&fit=crop&q=80`
  const res = await fetch(imgUrl)
  if (!res.ok) throw new Error(`Download failed ${res.status} for ${key}`)
  const buffer = Buffer.from(await res.arrayBuffer())
  const outPath = join(TEMP_DIR, `${key}.jpg`)
  writeFileSync(outPath, buffer)
  return outPath
}

async function uploadToSupabase(key) {
  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  })

  const filePath = join(TEMP_DIR, `${key}.jpg`)
  const buffer = readFileSync(filePath)

  const { error: uploadError } = await supabase.storage
    .from('site-media')
    .upload(`${key}.jpg`, buffer, {
      upsert: true,
      contentType: 'image/jpeg',
      cacheControl: '31536000',
    })

  if (uploadError) {
    console.error(`  ✗ Storage upload failed:`, uploadError.message)
    return null
  }

  const { data: { publicUrl } } = supabase.storage
    .from('site-media')
    .getPublicUrl(`${key}.jpg`)

  return publicUrl
}

async function upsertMedia(key, url, altText) {
  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  })

  const { error } = await supabase
    .from('site_media')
    .upsert({
      key,
      url,
      alt_text: altText || '',
      updated_at: new Date().toISOString(),
    }, { onConflict: 'key' })

  if (error) console.error(`  ✗ DB upsert failed:`, error.message)
}

function generateLicenses(sources) {
  let md = `# LICENSES.md — Stock Photos\n\n`
  md += `Foto-foto berikut diambil dari Unsplash (Unsplash License) untuk keperluan pengisian konten sementara HICFEST 2026.\n`
  md += `Lisensi Unsplash mengizinkan penggunaan komersial tanpa atribusi wajib.\n\n`
  md += `| Media Key | Fotografer | Sumber | Diambil |\n`
  md += `|---|---|---|---|\n`

  for (const s of sources) {
    const date = s.created_at ? new Date(s.created_at).toISOString().split('T')[0] : '-'
    md += `| ${s.key} | [${s.photographer}](${s.photographerUrl}) | [Unsplash](${s.url}) | ${date} |\n`
  }

  md += `\n---\n`
  md += `\n*Dibuat oleh scripts/fetch-stock-photos.mjs pada ${new Date().toISOString().split('T')[0]}*\n`
  writeFileSync(LICENSES_PATH, md)
  console.log(`\n✓ LICENSES.md ditulis (${sources.length} entries)`)
}

async function main() {
  console.log('=== HICFEST 2026 — Fetch Stock Photos ===\n')
  console.log(`Kelompok A: ${STOCK_KEYS.length} keys\n`)

  mkdirSync(TEMP_DIR, { recursive: true })

  // Step 1: Search + Download
  console.log('--- Step 1: Searching & Downloading ---')
  for (const { key, query, w, h, orientation } of STOCK_KEYS) {
    process.stdout.write(`  ${key}... `)
    try {
      const photo = await fetchPhoto(key, query, orientation || 'landscape')
      if (!photo) { console.log('  SKIPPED (no results)'); continue }

      await downloadPhoto(photo, key, w, h)
      console.log(`  ✓ Downloaded`)

      sources.push({
        key,
        url: photo.links.html,
        photographer: photo.user.name,
        photographerUrl: `https://unsplash.com/@${photo.user.username}`,
        alt: photo.alt_description || '',
        created_at: photo.created_at,
      })
    } catch (err) {
      console.error(`  ✗ ${err.message}`)
    }
  }

  if (sources.length === 0) {
    console.log('\nTidak ada foto yang berhasil diunduh. Cek API key / koneksi.')
    process.exit(1)
  }

  // Step 2: Upload to Supabase
  console.log('\n--- Step 2: Uploading to Supabase ---')
  for (const { key } of STOCK_KEYS) {
    process.stdout.write(`  ${key}... `)
    try {
      const publicUrl = await uploadToSupabase(key)
      if (!publicUrl) { console.log('  SKIPPED'); continue }

      const source = sources.find(s => s.key === key)
      await upsertMedia(key, publicUrl, source?.alt || '')
      console.log(`  ✓ ${publicUrl}`)
    } catch (err) {
      console.error(`  ✗ ${err.message}`)
    }
  }

  // Step 3: Generate LICENSES.md
  console.log('\n--- Step 3: Generating LICENSES.md ---')
  generateLicenses(sources)

  console.log('\n=== SELESAI ===')
  console.log(`✓ ${sources.length}/${STOCK_KEYS.length} foto berhasil diunduh & diupload`)
  console.log(`  File sementara di: ${TEMP_DIR}`)
  console.log(`  (hapus folder ini setelah verifikasi: rm -rf ${TEMP_DIR})`)
}

main().catch(err => { console.error(err); process.exit(1) })
