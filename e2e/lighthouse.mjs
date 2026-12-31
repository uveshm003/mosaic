// Lighthouse CI on one page of every template, on mobile, with the spec's budgets
// (lighthouserc.json). Personal site: Performance, Accessibility and Best Practices 95+,
// SEO 100. Brand under /brand: Performance 85+, Accessibility 95+; on its own site
// (lighthouserc.brand.json) the personal site's budgets. Brand has no SEO score while it's noindex.
// Run after `pnpm assemble`. Reports land in e2e/.lighthouseci.
//
// Each page runs three times and is judged on its best run. Keep it at three: on a fresh CI
// runner the first run of all starts Chrome cold and has scored 74 where the next two scored
// 99 and 100, so a single run fails at random.
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'

const dist = path.join(import.meta.dirname, '.dist')
const origin = 'http://localhost:4317'
const site = existsSync(path.join(dist, '.site'))
  ? readFileSync(path.join(dist, '.site'), 'utf8').trim()
  : 'hub'

// Each page template, as the route it is built from. A standalone site has its own.
const standalone = [
  /^\/$/,
  /^\/projects$/,
  /^\/projects\/[^/]+$/,
  /^\/blogs$/,
  /^\/blogs\/[^/]+$/,
  /^\/lab$/,
  /^\/open-source$/,
  /^\/lab\/[^/]+$/,
  /^\/resume$/,
]
const hub = [
  /^\/$/,
  /^\/flutter$/,
  /^\/flutter\/[^/]+$/,
  /^\/freelance$/,
  /^\/freelance\/[^/]+$/,
  /^\/fullstack$/,
  /^\/fullstack\/[^/]+$/,
  /^\/product$/,
  /^\/product\/[^/]+\/[^/]+$/,
  /^\/brand\/$/,
  /^\/brand\/(?!series\/)[^/]+$/,
  /^\/brand\/series\/[^/]+$/,
  /^\/brand\/(?!videos\/|series\/)[^/]+\/[^/]+$/,
  /^\/brand\/videos\/[^/]+$/,
]
// The brand: its home, a format, a series, a post and a video.
const brand = [
  /^\/$/,
  /^\/(?!series\/)[^/]+$/,
  /^\/series\/[^/]+$/,
  /^\/(?!videos\/|series\/)[^/]+\/[^/]+$/,
  /^\/videos\/[^/]+$/,
]
const templates = site === 'hub' ? hub : site === 'brand' ? brand : standalone
// The brand on its own: the portfolios' budgets, and no SEO score while it is noindex.
const config = site === 'brand' ? 'lighthouserc.brand.json' : 'lighthouserc.json'

function pages() {
  const found = []
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const full = path.join(dir, name)
      if (statSync(full).isDirectory()) {
        if (!/\/_next$|\/(flutter\/)?demos$/.test(full)) walk(full)
      } else if (name.endsWith('.html')) {
        const route = `/${path.relative(dist, full)}`.replace(/\.html$/, '').replace(/index$/, '')
        if (!/(^|\/)(404|_not-found|_)$/.test(route)) found.push(route)
      }
    }
  }
  walk(dist)
  return found.sort()
}

const all = pages()
const urls = templates.flatMap((t) => {
  const first = all.find((p) => t.test(p))
  return first ? [origin + first] : []
})
console.log(`Lighthouse on ${String(urls.length)} templates:\n${urls.join('\n')}`)

const { status } = spawnSync(
  'lhci',
  ['autorun', `--config=${config}`, ...urls.map((u) => `--collect.url=${u}`)],
  { cwd: import.meta.dirname, stdio: 'inherit' },
)
process.exit(status ?? 1)
