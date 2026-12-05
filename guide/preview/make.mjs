// Writes the preview snapshot: production content plus the content files in guide/content/
// (load-content.mjs).
//   node make.mjs <repo snapshot> <production backup> <preview out>
// The repo snapshot becomes the production backup only when it is a real production export:
// no seed data and no drafts (the same rule as productionSnapshotError). Anything else, or a
// missing snapshot on a fresh clone, falls back to the committed backup.
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { withContent } from './load-content.mjs'

const [snap, prod, out] = process.argv.slice(2)
const read = (f) => JSON.parse(readFileSync(f, 'utf8'))
const isProduction = (s) =>
  s.drafts === false &&
  !Object.values(s.collections).some((list) => list.some((d) => d._seed)) &&
  !Object.values(s.globals).some((g) => g?._seed)

if (existsSync(snap) && isProduction(read(snap))) copyFileSync(snap, prod)
else if (!existsSync(prod))
  throw new Error(`No production snapshot: export one with \`pnpm content:export\` first.`)
const contentDir = path.resolve(import.meta.dirname, '../content')
writeFileSync(out, JSON.stringify(withContent(read(prod), contentDir), null, 2))
console.log(`Preview snapshot: ${out}`)
