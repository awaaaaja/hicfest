import { writeFileSync, existsSync, mkdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const outputDir = join(__dirname, '..', 'public', 'placeholders')

const MEDIA_KEY_META = {
  hero_background: { width: 1600, height: 900, label: 'Hero Background', type: 'landscape-wide' },
  about_harau_image: { width: 1600, height: 900, label: 'Tentang Harau', type: 'landscape-wide' },
  program_climbing_competition: { width: 1200, height: 900, label: 'Climbing Competition', type: 'landscape-43' },
  program_fun_climbing: { width: 1200, height: 900, label: 'Fun Climbing', type: 'landscape-43' },
  program_slackline: { width: 1200, height: 900, label: 'Slackline', type: 'landscape-43' },
  program_food_festival: { width: 1200, height: 900, label: 'Food Festival', type: 'landscape-43' },
  program_outdoor_expo: { width: 1200, height: 900, label: 'Outdoor Expo', type: 'landscape-43' },
  program_talk_show: { width: 1200, height: 900, label: 'Niche Talk Show', type: 'landscape-43' },
  vertical_warrior_poster: { width: 900, height: 1200, label: 'Vertical Warrior', type: 'portrait' },
  culture_walking_tour: { width: 1200, height: 900, label: 'Harau Walking Tour', type: 'landscape-43' },
  culture_performance: { width: 1200, height: 900, label: 'Seni & Budaya', type: 'landscape-43' },
  venue_map: { width: 1600, height: 900, label: 'Peta Venue', type: 'landscape-wide' },
  venue_camp_1: { width: 1600, height: 900, label: 'Camp 1', type: 'landscape-wide' },
  venue_camp_2: { width: 1200, height: 900, label: 'Camp 2', type: 'landscape-43' },
  venue_camp_3: { width: 1200, height: 900, label: 'Camp 3', type: 'landscape-43' },
  logo_fpti: { width: 400, height: 400, label: 'FPTI', type: 'logo' },
  logo_pemprov_sumbar: { width: 400, height: 400, label: 'Pemprov Sumbar', type: 'logo' },
  logo_fpti_sumbar: { width: 400, height: 400, label: 'FPTI Sumbar', type: 'logo' },
  logo_uiaa: { width: 400, height: 400, label: 'UIAA', type: 'logo' },
  guest_athlete_steve_long: { width: 400, height: 400, label: 'Steve Long', type: 'logo' },
  guest_athlete_yuji_hirayama: { width: 400, height: 400, label: 'Yuji Hirayama', type: 'logo' },
  guest_athlete_sasha_digiulian: { width: 400, height: 400, label: 'Sasha DiGiulian', type: 'logo' },
  guest_athlete_putra_tri: { width: 400, height: 400, label: 'Putra Tri', type: 'logo' },
  guest_artist_giring: { width: 400, height: 400, label: 'Giring', type: 'logo' },
  guest_artist_raffi: { width: 400, height: 400, label: 'Raffi Ahmad', type: 'logo' },
  guest_artist_fiersa: { width: 400, height: 400, label: 'Fiersa Besari', type: 'logo' },
  guest_artist_sanggar_darak: { width: 400, height: 400, label: 'Darak Badarak', type: 'logo' },
  logo_media_bbc: { width: 400, height: 400, label: 'BBC', type: 'logo' },
  logo_media_cnn: { width: 400, height: 400, label: 'CNN', type: 'logo' },
  logo_media_afp: { width: 400, height: 400, label: 'AFP', type: 'logo' },
  logo_media_xinhua: { width: 400, height: 400, label: 'Xinhua', type: 'logo' },
  logo_media_planetmountain: { width: 400, height: 400, label: 'Planetmountain', type: 'logo' },
  logo_media_gripped: { width: 400, height: 400, label: 'Gripped', type: 'logo' },
  logo_media_climbingmag: { width: 400, height: 400, label: 'Climbing Mag', type: 'logo' },
  logo_media_detiksport: { width: 400, height: 400, label: 'Detik Sport', type: 'logo' },
  logo_media_ibex: { width: 400, height: 400, label: 'IBEX', type: 'logo' },
  logo_media_infosumbar: { width: 400, height: 400, label: 'Info Sumbar', type: 'logo' },
  logo_media_harauinfinity: { width: 400, height: 400, label: 'Harau Infinity', type: 'logo' },
  logo_media_komunitasmerahputih: { width: 400, height: 400, label: 'Merah Putih', type: 'logo' },
}

function generateCragSilhouette(w, h) {
  const peaks = [
    `${w * 0.05} ${h}`,
    `${w * 0.12} ${h * 0.45}`,
    `${w * 0.18} ${h * 0.55}`,
    `${w * 0.25} ${h * 0.35}`,
    `${w * 0.33} ${h * 0.5}`,
    `${w * 0.4} ${h * 0.28}`,
    `${w * 0.48} ${h * 0.42}`,
    `${w * 0.55} ${h * 0.2}`,
    `${w * 0.62} ${h * 0.38}`,
    `${w * 0.7} ${h * 0.15}`,
    `${w * 0.78} ${h * 0.32}`,
    `${w * 0.85} ${h * 0.22}`,
    `${w * 0.92} ${h * 0.4}`,
    `${w * 0.97} ${h * 0.3}`,
    `${w} ${h}`,
  ].join(' L')

  const secondary = [
    `${w * 0.08} ${h}`,
    `${w * 0.15} ${h * 0.55}`,
    `${w * 0.22} ${h * 0.62}`,
    `${w * 0.3} ${h * 0.48}`,
    `${w * 0.38} ${h * 0.58}`,
    `${w * 0.45} ${h * 0.4}`,
    `${w * 0.52} ${h * 0.5}`,
    `${w * 0.58} ${h * 0.35}`,
    `${w * 0.65} ${h * 0.48}`,
    `${w * 0.72} ${h * 0.28}`,
    `${w * 0.8} ${h * 0.42}`,
    `${w * 0.88} ${h * 0.33}`,
    `${w * 0.95} ${h * 0.48}`,
    `${w} ${h * 0.38}`,
    `${w} ${h}`,
  ].join(' L')

  return { main: peaks, secondary }
}

function generateGonjongSilhouette(w, h) {
  const centerX = w / 2
  const roofW = w * 0.35
  const bodyW = w * 0.2
  const roofH = h * 0.4
  const bodyH = h * 0.15
  const tipH = h * 0.1

  const gonjong = [
    `${centerX - roofW} ${h}`,
    `${centerX - roofW} ${h * 0.75}`,
    `${centerX - roofW * 0.85} ${h * 0.5}`,
    `${centerX - roofW * 0.7} ${h * 0.35}`,
    `${centerX - roofW * 0.4} ${h * 0.45}`,
    `${centerX - roofW * 0.1} ${h * 0.2}`,
    `${centerX} ${h * 0.05}`,
    `${centerX + roofW * 0.1} ${h * 0.2}`,
    `${centerX + roofW * 0.4} ${h * 0.45}`,
    `${centerX + roofW * 0.7} ${h * 0.35}`,
    `${centerX + roofW * 0.85} ${h * 0.5}`,
    `${centerX + roofW} ${h * 0.75}`,
    `${centerX + roofW} ${h}`,
  ].join(' L')

  return { gonjong }
}

function generateTopoContours(w, h) {
  const lines = []
  for (let i = 1; i <= 5; i++) {
    const yBase = (h / 6) * i
    const points = []
    const numSegments = 10
    for (let j = 0; j <= numSegments; j++) {
      const x = (w / numSegments) * j
      const yOffset = Math.sin((j / numSegments) * Math.PI * 3 + i) * (h * 0.04)
      points.push(`${x} ${yBase + yOffset}`)
    }
    lines.push(points.join(' L'))
  }
  return lines
}

function generateSVG(key, { width, height, label, type }) {
  const forest = '#1B3A2B'
  const canyon = '#E8630C'
  const gold = '#C9A24B'
  const granite = '#4A4F45'
  const limestone = '#F5F1E6'
  const white = '#FFFFFF'

  let bgGradient, accentPrimary, accentSecondary, silhouette, silhouetteColor, gradientDir

  const isLogo = type === 'logo'

  if (isLogo) {
    bgGradient = `radial-gradient(circle at 50% 50%, ${forest}08 0%, ${forest}03 100%)`
    accentPrimary = forest
    accentSecondary = gold
    silhouette = `<circle cx="${width/2}" cy="${height/2}" r="${width*0.32}" fill="none" stroke="${forest}" stroke-width="1.5" opacity="0.2"/>
      <path d="M${width*0.38} ${height*0.62} L${width*0.5} ${height*0.3} L${width*0.62} ${height*0.62}Z" fill="${forest}" opacity="0.15"/>
      <text x="${width/2}" y="${height/2 + 4}" text-anchor="middle" dominant-baseline="middle" fill="${forest}" font-family="Inter, sans-serif" font-size="13" font-weight="600" opacity="0.9">${label}</text>`
  } else {
    const { main, secondary } = generateCragSilhouette(width, height)
    const topoLines = generateTopoContours(width, height)
    gradientDir = type === 'portrait' ? '180deg' : '135deg'
    bgGradient = `linear-gradient(${gradientDir}, ${forest} 0%, ${granite} 60%, ${forest}cc 100%)`
    accentPrimary = canyon
    accentSecondary = gold

    silhouette = `<path d="M${main}" fill="${canyon}" opacity="0.18"/>
      <path d="M${secondary}" fill="${granite}" opacity="0.15"/>
      ${topoLines.map((line, i) => `<path d="M${line}" fill="none" stroke="${white}" stroke-width="0.5" opacity="${0.03 + i * 0.02}"/>`).join('\n      ')}
      <text x="${width/2}" y="${height/2 - 12}" text-anchor="middle" dominant-baseline="middle" fill="${white}" font-family="Fraunces, Georgia, serif" font-size="${Math.round(Math.min(width, height) / 16)}" font-weight="700" opacity="0.85" letter-spacing="0.02em">${label}</text>
      <text x="${width/2}" y="${height/2 + Math.round(Math.min(width, height) / 14)}" text-anchor="middle" dominant-baseline="middle" fill="${white}" font-family="Inter, sans-serif" font-size="${Math.round(Math.min(width, height) / 32)}" opacity="0.3">HICFEST 2026</text>`
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" data-dimension="${width}x${height}" data-key="${key}">
  <rect width="${width}" height="${height}" fill="${bgGradient}"/>
  ${silhouette}
</svg>`
}

if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true })
}

for (const [key, meta] of Object.entries(MEDIA_KEY_META)) {
  const filePath = join(outputDir, `${key}.svg`)
  const svg = generateSVG(key, meta)
  writeFileSync(filePath, svg, 'utf-8')
  console.log(`Generated: ${key}.svg (${meta.width}x${meta.height}) — ${meta.label}`)
}

console.log(`\nDone! Generated ${Object.keys(MEDIA_KEY_META).length} placeholder SVGs.`)
