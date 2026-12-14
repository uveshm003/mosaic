import { Frame, Hatch, PageHead } from '@mosaic/web'
import { Newspaper } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PostGrid } from '../../components/PostGrid'
import { brandPosts, typeFromSlug, typeLabel, typeSlug, typesWithPosts } from '../../lib/content'
import { automaticLabel } from '../../lib/labels'
import { formatIntro, toCard } from '../../lib/view'

interface Props {
  params: Promise<{ kind: string }>
}

// Only formats with posts get a page. A static export needs at least one path; the
// placeholder renders as not found.
export function generateStaticParams() {
  const kinds = typesWithPosts(brandPosts()).map((t) => ({ kind: typeSlug[t] }))
  return kinds.length > 0 ? kinds : [{ kind: '_' }]
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const type = typeFromSlug((await params).kind)
  return type ? { title: typeLabel[type], description: formatIntro[type] } : {}
}

export default async function Kind({ params }: Props) {
  const type = typeFromSlug((await params).kind)
  const posts = type ? brandPosts().filter((p) => p.type === type) : []
  if (!type || posts.length === 0) notFound()
  // Concepts and analyses say what they are on the list too.
  const label = automaticLabel(type)
  return (
    <Frame>
      <PageHead
        icon={<Newspaper />}
        title={typeLabel[type]}
        caption={[formatIntro[type], label].filter(Boolean).join(' ')}
      />
      <Hatch />
      <PostGrid posts={posts.map(toCard)} level={2} />
      <Hatch />
    </Frame>
  )
}
