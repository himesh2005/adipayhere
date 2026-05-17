import QRCode from 'qrcode'
import sharp from 'sharp'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')

// The URL the QR should resolve to when scanned. Override via CLI arg or
// QR_URL env var so this script is reusable after each redeploy.
//   node scripts/generate-qr.mjs https://hey-adi.vercel.app
const TARGET_URL =
  process.argv[2] || process.env.QR_URL || 'https://adipayhere.vercel.app/'

const OUT_PNG = path.join(ROOT, 'gpay-qr.png')
const OUT_SVG = path.join(ROOT, 'gpay-qr.svg')

async function main() {
  // Render the QR at the highest error-correction level so it survives
  // WhatsApp / Telegram recompression on the way to the recipient.
  const qrBuffer = await QRCode.toBuffer(TARGET_URL, {
    errorCorrectionLevel: 'H',
    margin: 1,
    width: 720,
    color: { dark: '#202124', light: '#ffffff' },
  })
  const qrHref = `data:image/png;base64,${qrBuffer.toString('base64')}`

  const cardSvg = buildCardSvg({ qrHref, url: TARGET_URL })

  await fs.writeFile(OUT_SVG, cardSvg, 'utf8')
  await sharp(Buffer.from(cardSvg), { density: 220 })
    .png({ compressionLevel: 9, quality: 95 })
    .toFile(OUT_PNG)

  console.log('Generated:')
  console.log('   ' + OUT_PNG)
  console.log('   ' + OUT_SVG)
  console.log('QR encodes: ' + TARGET_URL)
}

function buildCardSvg({ qrHref, url }) {
  let host = url
  try {
    const u = new URL(url)
    host = u.host + (u.pathname !== '/' ? u.pathname : '')
  } catch {}

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1280" viewBox="0 0 900 1280">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="1" stop-color="#f6f7fb"/>
    </linearGradient>
    <linearGradient id="band" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#4285F4"/>
      <stop offset="0.33" stop-color="#34A853"/>
      <stop offset="0.66" stop-color="#FBBC04"/>
      <stop offset="1" stop-color="#EA4335"/>
    </linearGradient>
    <filter id="cardShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="14"/>
      <feOffset dy="10"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.18"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <rect width="900" height="1280" fill="#eef0f6"/>

  <g filter="url(#cardShadow)">
    <rect x="60" y="60" width="780" height="1160" rx="40" ry="40" fill="url(#bg)" stroke="#e6e8f0" stroke-width="1"/>
  </g>

  <rect x="60" y="60" width="780" height="6" rx="3" fill="url(#band)"/>

  <!-- GPay logo lockup, centered horizontally on the card -->
  <g transform="translate(346, 130)">
    <g transform="scale(1.1)">
      <path fill="#4285F4" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.1 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"/>
      <path fill="#34A853" d="M6.3 14.7l6.6 4.8C14.6 16 18.9 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.1 29.5 4 24 4 16.3 4 9.6 8.3 6.3 14.7z"/>
      <path fill="#FBBC04" d="M24 44c5.4 0 10.3-2 14-5.4l-6.5-5.3C29.4 35 26.8 36 24 36c-5.3 0-9.7-3.4-11.3-8L6 33.1C9.2 39.4 16 44 24 44z"/>
      <path fill="#EA4335" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.2 5.7l6.5 5.3C41.6 35.7 44 30.3 44 24c0-1.2-.1-2.3-.4-3.5z"/>
    </g>
    <text x="68" y="38" font-family="Arial, Helvetica, sans-serif" font-size="36" font-weight="500" fill="#202124">Pay</text>
  </g>

  <text x="450" y="240" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#5f6368" letter-spacing="0.5">SCAN ANY UPI APP TO OPEN</text>

  <!-- Plain QR — no scanner brackets so it reads like a real merchant QR card -->
  <g transform="translate(150, 290)">
    <rect x="-10" y="-10" width="620" height="620" rx="28" ry="28" fill="#ffffff" stroke="#e6e8f0" stroke-width="1.5"/>
    <image href="${qrHref}" x="0" y="0" width="600" height="600" preserveAspectRatio="xMidYMid meet"/>
  </g>

  <!-- Recipient block — clean, no decorative heart -->
  <g transform="translate(450, 990)">
    <text text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="32" font-weight="600" fill="#202124">For Adi</text>
    <text y="38" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="18" fill="#5f6368">${escapeXml(host)}</text>
  </g>

  <line x1="160" y1="1080" x2="740" y2="1080" stroke="#e6e8f0" stroke-width="1"/>

  <g transform="translate(160, 1115)">
    <rect x="0" y="0" width="200" height="42" rx="21" fill="#1a73e8"/>
    <text x="100" y="27" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="600" fill="#ffffff">SCAN TO OPEN</text>
  </g>
  <g transform="translate(740, 1142)">
    <text text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#5f6368">
      Secured by <tspan font-weight="700" fill="#202124">Google</tspan>
    </text>
  </g>

  <text x="450" y="1190" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#80868b">Powered by Google Pay</text>
</svg>`
}

function escapeXml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
