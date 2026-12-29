// Renders each standalone site's social preview (public/og.png), Apple touch icon, favicon.ico
// and icon.svg, in the sites' shared look and mark (packages/web). Rerun after changing a tagline:
//
//   pnpm --filter @mosaic/e2e og:sites
//
// Uses Playwright's Chromium, or the installed Chrome when Chromium isn't downloaded.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'
// Node strips the types; mark.ts has no JSX on purpose.
import { markSvg } from '../packages/web/src/mark.ts'

const repo = join(dirname(fileURLToPath(import.meta.url)), '..')
const NAME = 'Uvesh Menpur'

// Light values from packages/web/src/styles.css.
const t = {
  bg: '#fafaf9',
  fg: '#0a0a0a',
  muted: '#6b6b6b',
  border: '#e5e5e5',
  hatch: 'rgba(156,163,175,0.25)',
}

const sites = [
  {
    app: 'flutter',
    host: 'uveshmenpur-flutter.vercel.app',
    role: 'Flutter & Android Engineer',
    tagline:
      'Flutter engineer building cross-platform apps for mobile, desktop and web, with native Android experience.',
    chips: ['Flutter', 'Dart', 'Kotlin', 'BLE'],
  },
  {
    app: 'fullstack',
    host: 'uveshmenpur-fullstack.vercel.app',
    role: 'Full-stack Engineer',
    tagline: 'Backends and APIs in Java and Node, and the web and mobile apps on top of them.',
    chips: ['Java', 'Spring Boot', 'Node.js', 'PostgreSQL'],
  },
  {
    app: 'product',
    host: 'uveshmenpur-product.vercel.app',
    role: 'Software Engineer, Product',
    tagline:
      'Software engineer moving into product management, with 3+ years of building mobile and desktop products.',
    chips: ['Requirements', 'User flows', 'Flutter', 'Releases'],
  },
  {
    app: 'freelance',
    host: 'uveshmenpur-freelance.vercel.app',
    role: 'Freelance App Developer',
    tagline: 'Mobile apps, web apps and backends, built end to end for founders and small teams.',
    chips: ['Mobile apps', 'Web apps', 'Backends', 'MVPs'],
  },
  {
    app: 'brand',
    host: 'uveshmenpur-brand.vercel.app',
    role: 'By Uvesh Menpur',
    tagline: 'Brands are promises, kept in public: analyses, campaign concepts and book notes.',
    chips: ['Positioning', 'Naming', 'Campaigns', 'Books'],
  },
]

const escape = (s) =>
  s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

function card(s) {
  const chips = s.chips.map((c) => `<span class="chip"><i></i>${escape(c)}</span>`).join('')
  return `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&display=block">
<style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; background: ${t.bg}; color: ${t.fg}; position: relative;
    overflow: hidden; font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; }
  .mono { font-family: 'Geist Mono', ui-monospace, monospace; }
  .rail { position: absolute; top: 0; bottom: 0; width: 0; border-left: 3px dashed ${t.border}; }
  .rule { position: absolute; left: 0; right: 0; height: 0; border-top: 3px dashed ${t.border}; }
  .hatch { position: absolute; left: 100px; right: 100px; height: 40px;
    background: repeating-linear-gradient(-45deg, ${t.hatch} 0 1.5px, transparent 1.5px 11px); }
  .top { position: absolute; left: 140px; right: 140px; top: 56px; display: flex; align-items: center; gap: 22px; }
  .mark svg { display: block; }
  .who b { display: block; font-size: 30px; font-weight: 600; }
  .who span { font-size: 22px; color: ${t.muted}; }
  .main { position: absolute; left: 140px; right: 140px; top: 210px; }
  .status { display: flex; align-items: center; gap: 12px; font-size: 20px; color: ${t.muted}; }
  .status i { width: 12px; height: 12px; border-radius: 50%; background: #10b981; }
  h1 { font-size: 50px; line-height: 1.12; font-weight: 600; letter-spacing: -0.025em; margin-top: 18px; max-width: 900px; }
  .chips { display: flex; gap: 12px; margin-top: 30px; }
  .chip { display: flex; align-items: center; gap: 10px; font-size: 20px; padding: 8px 16px;
    border: 2px dashed ${t.border}; border-radius: 8px; background: #fff; }
  .chip i { width: 10px; height: 10px; border-radius: 50%; background: #0468d7; }
</style></head><body>
<div class="rail" style="left:100px"></div><div class="rail" style="right:100px"></div>
<div class="rule" style="top:168px"></div>
<div class="rule" style="top:536px"></div><div class="hatch" style="top:538px"></div>
<div class="rule" style="top:578px"></div>
<div class="top">
  <div class="mark">${markSvg(64)}</div>
  <div class="who"><b>${NAME}</b><span>${escape(s.role)}</span></div>
</div>
<div class="main">
  <div class="status mono"><i></i>${escape(s.host)}</div>
  <h1>${escape(s.tagline)}</h1>
  <div class="chips mono">${chips}</div>
</div>
</body></html>`
}

function icon(size, radius) {
  return `<!doctype html><html><body style="margin:0;background:transparent">${markSvg(size, radius)}</body></html>`
}

// favicon.ico holding one 32 × 32 PNG (supported by every current browser).
function ico(png) {
  const header = Buffer.alloc(22)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(1, 4)
  header.writeUInt8(32, 6)
  header.writeUInt8(32, 7)
  header.writeUInt16LE(1, 10)
  header.writeUInt16LE(32, 12)
  header.writeUInt32LE(png.length, 14)
  header.writeUInt32LE(22, 18)
  return Buffer.concat([header, png])
}

async function launch() {
  try {
    return await chromium.launch()
  } catch {
    return chromium.launch({ channel: 'chrome' })
  }
}

const browser = await launch()

async function shot(html, width, height, transparent = false) {
  const page = await browser.newPage({ viewport: { width, height } })
  await page.setContent(html, { waitUntil: 'networkidle' })
  // Runs in the page; a string keeps Node's lint rules out of it.
  await page.evaluate('document.fonts.ready.then(() => true)')
  const png = await page.screenshot({
    omitBackground: transparent,
    clip: { x: 0, y: 0, width, height },
  })
  await page.close()
  return png
}

for (const s of sites) {
  const app = join(repo, 'apps', s.app)
  mkdirSync(join(app, 'public'), { recursive: true })
  writeFileSync(join(app, 'public/og.png'), await shot(card(s), 1200, 630))
  // Apple rounds the touch icon itself, so it gets square corners.
  writeFileSync(join(app, 'src/app/apple-icon.png'), await shot(icon(180, 0), 180, 180))
  writeFileSync(join(app, 'src/app/favicon.ico'), ico(await shot(icon(32, 10), 32, 32, true)))
  writeFileSync(join(app, 'src/app/icon.svg'), `${markSvg(48)}\n`)
  console.log(
    `wrote apps/${s.app}: public/og.png, src/app/apple-icon.png, src/app/favicon.ico, src/app/icon.svg`,
  )
}
await browser.close()
