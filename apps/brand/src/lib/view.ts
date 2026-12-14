import type { Post } from '@mosaic/content/payload-types'
import { readMinutes } from '@mosaic/web/content'
import { displayTitle, excerpt, postPath, typeSingular } from './content'

/** A post as a card: its format leads the tags. */
export interface CardPost {
  id: number
  type: Post['type']
  href: string
  title: string
  excerpt: string
  minutes: number
  tags: string[]
}

export const toCard = (post: Post): CardPost => ({
  id: post.id,
  type: post.type,
  href: postPath(post),
  title: displayTitle(post.title),
  excerpt: excerpt(post),
  minutes: readMinutes(post.body),
  tags: [typeSingular[post.type], ...(post.tags ?? []).slice(0, 2)],
})

/** A line under each format's title. */
export const formatIntro: Partial<Record<Post['type'], string>> = {
  essay: 'Arguments about brands, made at length.',
  'brand-breakdown': 'How brands that work actually work, taken apart.',
  'campaign-concept': 'Campaigns nobody asked for, pitched anyway.',
  'book-notes': 'What the books said, and what was worth keeping.',
  'research-note': 'Small studies, looked at closely.',
  video: 'The same thinking, out loud.',
}
