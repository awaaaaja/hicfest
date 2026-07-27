import { writeFileSync, existsSync, mkdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const outputDir = join(__dirname, '..', 'public', 'placeholders')

const MEDIA_KEY_META = {
  hero_background: { width: 1600, height: 900, label: 'Hero Background' },
  about_harau_image: { width: 1600, height: 900, label: 'Tentang Harau' },
  program_climbing_competition: { width: 1200, height: 900, label: 'Climbing Competition' },
  program_fun_climbing: { width: 1200, height: 900, label: 'Fun Climbing' },
  program_slackline: { width: 1200, height: 900, label: 'Slackline' },
  program_food_festival: { width: 1200, height: 900, label: 'Food Festival' },
  program_outdoor_expo: { width: 1200, height: 900, label: 'Outdoor Expo' },
  program_talk_show: { width: 1200, height: 900, label: 'Niche Talk Show' },
  vertical_warrior_poster: { width: 900, height: 1200, label: 'Vertical Warrior Poster' },
  culture_walking_tour: { width: 1200, height: 900, label: 'Harau Walking Tour' },
  culture_performance: { width: 1200, height: 900, label: 'Seni & Budaya' },
  venue_map: { width: 1600, height: 900, label: 'Peta Venue' },
  venue_camp_1: { width: 1600, height: 900, label: 'Camp 1' },
  venue_camp_2: { width: 1200, height: 900, label: 'Camp 2' },
  venue_camp_3: { width: 1200, height: 900, label: 'Camp 3' },
  logo_fpti: { width: 400, height: 400, label: 'Logo FPTI' },
  logo_pemprov_sumbar: { width: 400, height: 400, label: 'Logo Pemprov Sumbar' },
  logo_fpti_sumbar: { width: 400, height: 400, label: 'Logo FPTI Sumbar' },
  logo_uiaa: { width: 400, height: 400, label: 'Logo UIAA' },
}

function generateSVG(key, { width, height, label }) {
  const isLandscapeWide = width === 1600 && height === 900
  const isLandscape43 = width === 1200 && height === 900
  const isPortrait = width === 900 && height === 1200
  const isLogo = width <= 400 && height <= 400

  let bgGradient, accentColor, silhouette

  if (isLandscapeWide) {
    bgGradient = 'linear-gradient(135deg, #1B3A2B 0%, #4A4F45 50%, #1B3A2B 100%)'
    accentColor = '#E8630C'
    silhouette = `<path d="M${width*0.1} ${height} L${width*0.2} ${height*0.4} L${width*0.3} ${height*0.6} L${width*0.4} ${height*0.3} L${width*0.55} ${height*0.55} L${width*0.65} ${height*0.25} L${width*0.75} ${height*0.45} L${width*0.85} ${height*0.35} L${width*0.9} ${height*0.5} L${width*0.95} ${height}Z" fill="${accentColor}" opacity="0.15"/>`
  } else if (isLandscape43) {
    bgGradient = 'linear-gradient(135deg, #4A4F45 0%, #1B3A2B 50%, #4A4F45 100%)'
    accentColor = '#C9A24B'
    silhouette = `<path d="M${width*0.15} ${height} L${width*0.25} ${height*0.5} L${width*0.35} ${height*0.65} L${width*0.45} ${height*0.35} L${width*0.6} ${height*0.6} L${width*0.7} ${height*0.3} L${width*0.8} ${height*0.5} L${width*0.85} ${height}Z" fill="${accentColor}" opacity="0.12"/>`
  } else if (isPortrait) {
    bgGradient = 'linear-gradient(180deg, #1B3A2B 0%, #0F1E15 100%)'
    accentColor = '#E8630C'
    silhouette = `<path d="M${width*0.3} ${height} L${width*0.2} ${height*0.3} L${width*0.4} ${height*0.5} L${width*0.5} ${height*0.15} L${width*0.6} ${height*0.4} L${width*0.7} ${height*0.25} L${width*0.8} ${height*0.55} L${width*0.7} ${height}Z" fill="${accentColor}" opacity="0.15"/>`
  } else if (isLogo) {
    bgGradient = `radial-gradient(circle, rgba(27,58,43,0.1) 0%, rgba(27,58,43,0.05) 100%)`
    accentColor = '#1B3A2B'
    silhouette = `<circle cx="${width/2}" cy="${height/2}" r="${width*0.3}" fill="none" stroke="${accentColor}" stroke-width="2" opacity="0.3"/><path d="M${width*0.35} ${height*0.65} L${width*0.5} ${height*0.3} L${width*0.65} ${height*0.65}Z" fill="${accentColor}" opacity="0.2"/>`
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <pattern id="contour-${key}" patternUnits="userSpaceOnUse" width="80" height="80" opacity="0.04">
      <path d="M0 40 Q20 20 40 40 T80 40" fill="none" stroke="#FFFFFF" stroke-width="0.5"/>
    </pattern>
  </defs>
  <rect width="${width}" height="${height}" fill="${bgGradient}"/>
  <rect width="${width}" height="${height}" fill="url(#contour-${key})"/>
  ${silhouette}
  <text x="${width/2}" y="${height/2 - 8}" text-anchor="middle" dominant-baseline="middle" fill="white" font-family="Inter, sans-serif" font-size="${Math.round(Math.min(width, height) / 18)}" font-weight="600" opacity="0.9">${label}</text>
  <text x="${width/2}" y="${height/2 + Math.round(Math.min(width, height) / 18) + 12}" text-anchor="middle" dominant-baseline="middle" fill="white" font-family="Inter, sans-serif" font-size="${Math.round(Math.min(width, height) / 36)}" opacity="0.5">${width}×${height}</text>
</svg>`
}

if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true })
}

for (const [key, meta] of Object.entries(MEDIA_KEY_META)) {
  const filePath = join(outputDir, `${key}.svg`)
  const svg = generateSVG(key, meta)
  writeFileSync(filePath, svg, 'utf-8')
  console.log(`Generated: ${key}.svg (${meta.width}x${meta.height})`)
}

console.log(`\nDone! Generated ${Object.keys(MEDIA_KEY_META).length} placeholder SVGs.`)
