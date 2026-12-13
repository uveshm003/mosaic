import {
  buildSnapshot,
  localizeMedia,
  productionSnapshotError,
  SNAPSHOT_PATH,
} from '@mosaic/content/snapshot'
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { getPayload } from 'payload'
import { parseCmsEnv } from '../src/env'
import config from '../src/payload.config'

// `payload run scripts/export.ts drafts` includes drafts, for local preview only.
const drafts = process.argv.slice(2).includes('drafts')
const env = parseCmsEnv(process.env)

const payload = await getPayload({ config })
const snapshot = await buildSnapshot(payload, { appEnv: env.APP_ENV, drafts })
await payload.destroy()

if (env.APP_ENV === 'production') {
  const error = productionSnapshotError(snapshot)
  if (error) throw new Error(error)
}

const repoRoot = path.resolve(import.meta.dirname, '../../..')
// Images published content uses are copied into the personal site, which serves them for itself
// and the brand, and into each standalone site.
const media = path.join(repoRoot, 'apps/site/public/media')
const localized = await localizeMedia(snapshot, media)
for (const app of ['flutter']) {
  const copy = path.join(repoRoot, 'apps', app, 'public/media')
  rmSync(copy, { recursive: true, force: true })
  if (existsSync(media)) cpSync(media, copy, { recursive: true })
}
const file = path.join(repoRoot, SNAPSHOT_PATH)
mkdirSync(path.dirname(file), { recursive: true })
writeFileSync(file, `${JSON.stringify(localized, null, 2)}\n`)
const counts = Object.entries(localized.collections).map(
  ([name, docs]) => `${name} ${String(docs.length)}`,
)
console.log(`Wrote ${SNAPSHOT_PATH}${drafts ? ' (with drafts)' : ''}: ${counts.join(', ')}`)
process.exit(0)
