import { afterEach, describe, expect, it, vi } from 'vitest'
import saved from './open-source.json'
import { byArea, contributions, explained, prUrl, tidy } from './open-source'

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

const answer = (items: unknown[]) =>
  vi.fn(() => Promise.resolve(Response.json({ total_count: items.length, items })))

describe('open source', () => {
  it.each([
    ['fix(player): point the swipe hint', 'Point the swipe hint'],
    ['[html] Fix :empty matching', 'Fix :empty matching (html)'],
    ['🐛 Don’t report it', 'Don’t report it'],
    ['shelf_static: ignore invalid headers', 'Ignore invalid headers (shelf_static)'],
    ['Allow build 5 in riverpod_generator', 'Allow build 5 in riverpod_generator'],
  ])('tidies %s', (title, expected) => {
    expect(tidy(title)).toBe(expected)
  })

  it('only explains fixes that were merged', () => {
    const merged = saved.map(prUrl)
    for (const fix of explained) expect(merged).toContain(prUrl(fix))
  })

  it('knows every saved project, and shows each pull request once', () => {
    const areas = byArea(saved)
    expect(areas.map((a) => a.title)).not.toContain('Other projects')
    expect(areas.flatMap((a) => a.repos.flatMap((r) => r.merged))).toHaveLength(saved.length)
  })

  it('adds what GitHub knows to the saved list', async () => {
    const item = (repo: string, number: number, merged_at: string | null) => ({
      repository_url: `https://api.github.com/repos/${repo}`,
      number,
      title: 'New',
      pull_request: { merged_at },
    })
    const first = saved[0]
    if (!first) throw new Error('The saved list is empty')
    vi.stubGlobal(
      'fetch',
      answer([
        item('someone/new', 1, '2099-01-01T00:00:00Z'),
        item(first.repo, first.number, `${first.merged}T00:00:00Z`),
        item('agntcy/dir', 9, '2099-01-01T00:00:00Z'),
      ]),
    )
    const all = await contributions()
    expect(all).toHaveLength(saved.length + 1)
    expect(all[0]?.repo).toBe('someone/new')
    expect(byArea(all).at(-1)?.title).toBe('Other projects')
  })

  it('falls back to the saved list', async () => {
    vi.spyOn(console, 'warn').mockReturnValue(undefined)
    vi.stubGlobal('fetch', () => Promise.resolve(new Response('', { status: 403 })))
    expect(await contributions()).toHaveLength(saved.length)
  })
})
