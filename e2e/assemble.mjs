// Puts a site's static export where the tests serve it (e2e/.dist), the way the deploy does.
//
//   node assemble.mjs          the hub: apps/site at the root and apps/brand under /brand
//   node assemble.mjs flutter  a standalone site: apps/flutter at the root
//
// Build the apps first. .dist/.site names the site, so the tests know which checks apply.
import { cpSync, existsSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(import.meta.dirname, '.dist')
const site = process.argv[2] ?? 'hub'
const parts = site === 'hub' ? { site: '', brand: 'brand' } : { [site]: '' }

for (const app of Object.keys(parts)) {
  if (!existsSync(path.join(root, 'apps', app, 'out'))) {
    console.error(`apps/${app}/out is missing. Build it first.`)
    process.exit(1)
  }
}
rmSync(dist, { recursive: true, force: true })
for (const [app, at] of Object.entries(parts)) {
  cpSync(path.join(root, 'apps', app, 'out'), path.join(dist, at), { recursive: true })
}
writeFileSync(path.join(dist, '.site'), site)
console.log(`Assembled e2e/.dist (${site})`)
