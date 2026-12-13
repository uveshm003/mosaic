#!/usr/bin/env node
// Removes exported pages that only render the not-found page, e.g. /blogs before the first
// post. Next's static export still writes them, and GitHub Pages would serve them with a 200;
// without the file, Pages answers with 404.html and a real 404.
//
//   mosaic-prune-not-found out
import { existsSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import path from 'node:path'

const dir = path.resolve(process.argv[2] ?? 'out')
if (!existsSync(dir)) {
  console.error(`${dir} is missing. Build first.`)
  process.exit(1)
}

// A page's RSC payload (page.txt, next to page.html) carries the not-found digest whole; in
// the HTML it can be split across script chunks.
const NOT_FOUND = '"digest":"NEXT_HTTP_ERROR_FALLBACK;404"'
const keep = new Set(['404.html', '_not-found.html'])
const removed = []

const walk = (folder) => {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const full = path.join(folder, entry.name)
    if (entry.isDirectory()) {
      if (entry.name !== '_next') walk(full)
    } else if (entry.name.endsWith('.html') && !(folder === dir && keep.has(entry.name))) {
      const payload = full.replace(/\.html$/, '.txt')
      if (existsSync(payload) && readFileSync(payload, 'utf8').includes(NOT_FOUND)) {
        rmSync(full)
        rmSync(payload)
        removed.push(`/${path.relative(dir, full)}`)
      }
    }
  }
}
walk(dir)
console.log(
  removed.length > 0
    ? `Removed ${String(removed.length)} not-found pages: ${removed.join(', ')}`
    : 'No not-found pages to remove',
)
