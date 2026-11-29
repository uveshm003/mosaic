import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { localizeMedia, mediaFileUrls } from './media'
import type { Snapshot } from './schema'

const store = 'https://abc.public.blob.vercel-storage.com'

function snapshot(): Snapshot {
  return {
    collections: {
      media: [
        {
          id: 1,
          alt: 'Anchor screen',
          url: `${store}/anchor%20home.png`,
          sizes: { w480: { url: `${store}/anchor%20home-480x960.webp` }, w768: { url: null } },
        },
        // Dev uploads are served by the admin itself; the sites can't use them, so they stay.
        { id: 2, alt: 'Local', url: '/api/media/file/local.png' },
      ],
      projects: [
        {
          id: 1,
          body: {
            root: {
              children: [
                { type: 'block', fields: { image: { id: 1, url: `${store}/anchor%20home.png` } } },
              ],
            },
          },
        },
      ],
    },
  } as unknown as Snapshot
}

const fakeFetch = ((url: string) =>
  Promise.resolve(new Response(`bytes of ${url}`))) as unknown as typeof fetch

describe('mediaFileUrls', () => {
  it('lists each absolute original and generated size once', () => {
    expect(mediaFileUrls(snapshot())).toEqual([
      `${store}/anchor%20home.png`,
      `${store}/anchor%20home-480x960.webp`,
    ])
  })
})

describe('localizeMedia', () => {
  it('downloads the files and points every reference at /media/', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'mosaic-media-'))
    writeFileSync(path.join(dir, 'stale.png'), 'deleted since the last export')

    const result = await localizeMedia(snapshot(), dir, fakeFetch)

    expect(readFileSync(path.join(dir, 'anchor home.png'), 'utf8')).toBe(
      `bytes of ${store}/anchor%20home.png`,
    )
    expect(existsSync(path.join(dir, 'anchor home-480x960.webp'))).toBe(true)
    expect(existsSync(path.join(dir, 'stale.png'))).toBe(false)
    const json = JSON.stringify(result)
    expect(json).not.toContain(store)
    expect(json).toContain('"url":"/media/anchor%20home.png"')
    expect(json).toContain('"url":"/media/anchor%20home-480x960.webp"')
    expect(json).toContain('"url":"/api/media/file/local.png"')
  })

  it('fails the export when a file can’t be downloaded, keeping the previous images', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'mosaic-media-'))
    writeFileSync(path.join(dir, 'previous.png'), 'still used by the previous snapshot')
    const missing = (() =>
      Promise.resolve(new Response('gone', { status: 404 }))) as unknown as typeof fetch
    await expect(localizeMedia(snapshot(), dir, missing)).rejects.toThrow(/404/)
    expect(existsSync(path.join(dir, 'previous.png'))).toBe(true)
    expect(existsSync(`${dir}.partial`)).toBe(false)
  })

  it('refuses a file name that would leave the media folder', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'mosaic-media-'))
    const bad = snapshot()
    bad.collections.media = [
      { id: 3, url: `${store}/..%2Fescape.png` },
    ] as Snapshot['collections']['media']
    await expect(localizeMedia(bad, dir, fakeFetch)).rejects.toThrow(/file name/)
  })
})
