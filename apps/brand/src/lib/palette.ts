import type { BrandPostType } from './content'

/** Each kind of post takes one of the shared palette's surfaces (packages/tokens/css/base.css),
 *  with the ink that reads on it, so posters follow light and dark mode with the rest. */
const brick = { bg: 'var(--accent)', fg: 'var(--accent-fg)' }
const ink = { bg: 'var(--fg)', fg: 'var(--bg)' }
const sand = { bg: 'var(--highlight)', fg: 'var(--highlight-fg)' }
const brass = { bg: 'var(--accent-2)', fg: 'var(--bg)' }
const stone = { bg: 'var(--line)', fg: 'var(--fg)' }

export const typeColor: Record<BrandPostType, { bg: string; fg: string }> = {
  essay: brick,
  'brand-breakdown': ink,
  'campaign-concept': sand,
  'book-notes': stone,
  'research-note': brass,
  video: ink,
  teardown: ink,
  'improvement-proposal': sand,
  'case-study': stone,
}
