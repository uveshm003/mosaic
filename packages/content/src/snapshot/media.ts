import { mkdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import type { Snapshot } from './schema'

/** Where the personal site serves copied media; the brand shares its origin on Pages. */
export const MEDIA_URL_PREFIX = '/media/'

const isAbsolute = (url: unknown): url is string =>
  typeof url === 'string' && /^https?:\/\//.test(url)

/** Every absolute file URL on the snapshot's media: each original and each generated size. */
export function mediaFileUrls(snapshot: Snapshot): string[] {
  const urls = snapshot.collections.media.flatMap((doc) => [
    doc.url,
    ...Object.values(doc.sizes ?? {}).map((size) => size.url),
  ])
  return [...new Set(urls.filter(isAbsolute))]
}

function fileName(url: string): string {
  const name = decodeURIComponent(new URL(url).pathname.split('/').pop() ?? '')
  if (!name || name.startsWith('.') || /[/\\]/.test(name)) {
    throw new Error(`Media URL has no usable file name: ${url}`)
  }
  return name
}

/**
 * Downloads the snapshot's media into `dir`, emptied first, and points every reference at
 * `/media/<file>`. Visitors then load images from GitHub Pages, never from the media store,
 * whose free plan locks for a month if its transfer runs out. Relative URLs (dev uploads served
 * by the admin) are left alone; the sites ignore them.
 */
export async function localizeMedia(
  snapshot: Snapshot,
  dir: string,
  fetchFile: typeof fetch = fetch,
): Promise<Snapshot> {
  await rm(dir, { recursive: true, force: true })
  const urls = mediaFileUrls(snapshot)
  if (urls.length === 0) return snapshot

  await mkdir(dir, { recursive: true })
  const owners = new Map<string, string>()
  let json = JSON.stringify(snapshot)
  for (const url of urls) {
    const name = fileName(url)
    if (owners.has(name)) throw new Error(`Two media files are both named ${name}`)
    owners.set(name, url)
    const response = await fetchFile(url)
    if (!response.ok) throw new Error(`Couldn't download ${url}: ${String(response.status)}`)
    await writeFile(path.join(dir, name), Buffer.from(await response.arrayBuffer()))
    json = json.replaceAll(`"${url}"`, `"${MEDIA_URL_PREFIX}${encodeURIComponent(name)}"`)
  }
  return JSON.parse(json) as Snapshot
}
