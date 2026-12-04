// Writes the preview snapshot: production content plus dummy content (dummy.mjs).
//   node make.mjs <repo snapshot> <production backup> <preview out>
// The repo snapshot is copied to the backup only when it holds no seed data, so a preview
// left behind by an interrupted run never overwrites the real content.
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { withDummy } from './dummy.mjs'

const [snap, prod, out] = process.argv.slice(2)
const read = (f) => JSON.parse(readFileSync(f, 'utf8'))
const hasSeed = (s) =>
  Object.values(s.collections).some((list) => list.some((d) => d._seed)) ||
  Object.values(s.globals).some((g) => g?._seed)

const current = read(snap)
if (!hasSeed(current)) copyFileSync(snap, prod)
else if (!existsSync(prod)) throw new Error('The repo snapshot has seed data and there is no production backup.')
writeFileSync(out, JSON.stringify(withDummy(read(prod)), null, 2))
console.log(`Preview snapshot: ${out}`)
