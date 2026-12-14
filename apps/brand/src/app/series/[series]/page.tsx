import { Frame, Hatch, PageHead } from '@mosaic/web'
import { ListOrdered } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PostGrid } from '../../../components/PostGrid'
import { allSeries, brandPosts, displayTitle } from '../../../lib/content'
import { toCard } from '../../../lib/view'

interface Props {
  params: Promise<{ series: string }>
}

export function generateStaticParams() {
  const slugs = allSeries(brandPosts()).map((s) => ({ series: s.slug }))
  return slugs.length > 0 ? slugs : [{ series: '_' }]
}

export const dynamicParams = false

const find = (slug: string) => allSeries(brandPosts()).find((s) => s.slug === slug) ?? null

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const series = find((await params).series)
  return series ? { title: displayTitle(series.name) } : {}
}

export default async function SeriesPage({ params }: Props) {
  const series = find((await params).series)
  if (!series) notFound()
  const parts = series.posts.length
  return (
    <Frame>
      <PageHead
        icon={<ListOrdered />}
        title={displayTitle(series.name)}
        caption={`A series in ${String(parts)} ${parts === 1 ? 'part' : 'parts'}, to read in order.`}
      />
      <Hatch />
      <PostGrid
        posts={series.posts.map((p, i) => {
          const card = toCard(p)
          return { ...card, tags: [`Part ${String(i + 1)}`, ...card.tags.slice(0, 2)] }
        })}
        level={2}
      />
      <Hatch />
    </Frame>
  )
}
