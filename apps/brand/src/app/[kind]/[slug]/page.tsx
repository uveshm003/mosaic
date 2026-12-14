import { RichText } from '@mosaic/ui'
import { Frame, Hatch, Rule } from '@mosaic/web'
import { readMinutes } from '@mosaic/web/content'
import { jsonLdHtml } from '@mosaic/web/site'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PostGrid } from '../../../components/PostGrid'
import { YouTubeFacade } from '../../../components/YouTubeFacade'
import {
  allSeries,
  brandName,
  brandPosts,
  displayTitle,
  excerpt,
  formatDate,
  postPath,
  typeFromSlug,
  typeLabel,
  typeSingular,
  typeSlug,
} from '../../../lib/content'
import { automaticLabel } from '../../../lib/labels'
import { BRAND_URL, openGraphBase } from '../../../lib/site'
import { toCard } from '../../../lib/view'

interface Props {
  params: Promise<{ kind: string; slug: string }>
}

export function generateStaticParams() {
  const paths = brandPosts().map((p) => ({ kind: typeSlug[p.type], slug: p.slug }))
  return paths.length > 0 ? paths : [{ kind: '_', slug: '_' }]
}

export const dynamicParams = false

function find(kind: string, slug: string) {
  const type = typeFromSlug(kind)
  return brandPosts().find((p) => p.type === type && p.slug === slug) ?? null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kind, slug } = await params
  const post = find(kind, slug)
  if (!post) return {}
  const description = excerpt(post, 160)
  return {
    title: displayTitle(post.title),
    description,
    openGraph: {
      ...openGraphBase(brandName()),
      type: 'article',
      title: displayTitle(post.title),
      description,
      url: `${BRAND_URL}${postPath(post)}`,
    },
  }
}

const navLink =
  'group flex flex-col gap-1 border-b-2 border-dashed border-border px-6 py-4 hover:bg-muted/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary'

// One post. Concepts and analysis carry their labels; videos lead with the player; research
// and book notes list their sources; a series links its neighbours.
export default async function PostPage({ params }: Props) {
  const { kind, slug } = await params
  const post = find(kind, slug)
  if (!post) notFound()

  const label = automaticLabel(post.type, post.subject)
  const series = post.series
    ? allSeries(brandPosts()).find((s) => s.name === post.series)
    : undefined
  const place = series ? series.posts.findIndex((p) => p.id === post.id) : -1
  const previous = series && place > 0 ? series.posts[place - 1] : undefined
  const next = series && place >= 0 ? series.posts[place + 1] : undefined
  const more = brandPosts()
    .filter((p) => p.type === post.type && p.id !== post.id)
    .slice(0, 2)
  const references = post.references ?? []

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': post.type === 'video' ? 'VideoObject' : 'Article',
    headline: post.title,
    name: post.title,
    datePublished: post.publishedAt ?? undefined,
    uploadDate: post.type === 'video' ? (post.publishedAt ?? undefined) : undefined,
    author: { '@type': 'Person', name: 'Uvesh Menpur' },
    url: `${BRAND_URL}${postPath(post)}`,
  }

  return (
    <Frame>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
      <article className="w-full">
        <header className="px-6 pt-12 pb-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
          >
            <Link
              href={`/${typeSlug[post.type]}`}
              className="hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
            >
              {typeLabel[post.type]}
            </Link>
            <span aria-hidden>/</span>
            <span className="rounded border border-border px-1.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase">
              {typeSingular[post.type]}
            </span>
            {post._status === 'draft' && (
              <span className="rounded border border-amber-500/40 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-amber-800 uppercase dark:text-amber-300">
                Draft
              </span>
            )}
          </nav>
          <h1 className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
            {displayTitle(post.title)}
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            {post.publishedAt && (
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            )}
            <span aria-hidden>|</span>
            <span>{readMinutes(post.body)} min read</span>
          </p>
          {label && (
            <p className="mt-4 inline-block rounded-md border border-border px-2.5 py-1 text-xs font-medium">
              {label}
            </p>
          )}
          {series && (
            <p className="mt-3 text-xs text-muted-foreground">
              Part {place + 1} of {series.posts.length} in{' '}
              <Link
                href={`/series/${series.slug}`}
                className="font-medium text-foreground underline underline-offset-4"
              >
                {displayTitle(series.name)}
              </Link>
            </p>
          )}
        </header>

        {post.type === 'video' && post.youtubeUrl && (
          <div className="px-6 pb-6">
            <YouTubeFacade
              url={post.youtubeUrl}
              title={displayTitle(post.title)}
              className="rounded-md border border-border"
            />
          </div>
        )}

        <div className="prose-web px-6 pb-10">
          <RichText value={post.body} />
        </div>

        {references.length > 0 && (
          <>
            <Rule />
            <aside aria-labelledby="sources" className="px-6 py-6">
              <h2 id="sources" className="text-sm font-medium">
                Sources
              </h2>
              <ul className="mt-3 space-y-1.5 text-sm">
                {references.map((r) => (
                  <li key={r.url}>
                    <a
                      href={r.url}
                      className="underline underline-offset-4 hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      {displayTitle(r.title)}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </>
        )}

        {post.tags && post.tags.length > 0 && (
          <>
            <Rule />
            <ul className="flex flex-wrap gap-1.5 px-6 py-4" aria-label="Tags">
              {post.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded border border-border bg-muted/50 px-1.5 py-0.5 text-[10px] text-foreground/75"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </>
        )}
      </article>

      {(previous ?? next) && (
        <>
          <Hatch />
          <nav aria-label="In this series" className="grid w-full grid-cols-2">
            {previous ? (
              <Link href={postPath(previous)} className={`${navLink} border-r-2`}>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <ArrowLeft className="size-3" /> Previous in the series
                </span>
                <span className="truncate text-sm font-medium">{displayTitle(previous.title)}</span>
              </Link>
            ) : (
              <span className="border-r-2 border-b-2 border-dashed border-border" />
            )}
            {next ? (
              <Link href={postPath(next)} className={`${navLink} items-end text-right`}>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  Next in the series <ArrowRight className="size-3" />
                </span>
                <span className="truncate text-sm font-medium">{displayTitle(next.title)}</span>
              </Link>
            ) : (
              <span className="border-b-2 border-dashed border-border" />
            )}
          </nav>
        </>
      )}

      {more.length > 0 && (
        <>
          <Hatch />
          <section aria-labelledby="more" className="w-full">
            <h2 id="more" className="px-6 py-4 text-lg font-semibold tracking-tight">
              More {typeLabel[post.type].toLowerCase()}
            </h2>
            <div className="border-t-2 border-dashed border-border">
              <PostGrid posts={more.map(toCard)} />
            </div>
          </section>
        </>
      )}
      <Hatch />
    </Frame>
  )
}
