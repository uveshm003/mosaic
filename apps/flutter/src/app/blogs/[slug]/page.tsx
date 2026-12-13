import { RichText } from '@mosaic/ui'
import { Frame, Hatch } from '@mosaic/web'
import { isEnabled, isoDate, postFor, postsFor } from '@mosaic/web/content'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { pageMetadata } from '../../../lib/seo'
import { site } from '../../../lib/site'

interface Props {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  const slugs = isEnabled('flutter') ? postsFor('flutter').map(({ slug }) => ({ slug })) : []
  return slugs.length > 0 ? slugs : [{ slug: '_' }]
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = isEnabled('flutter') ? postFor('flutter', slug) : null
  if (!post) return {}
  return pageMetadata({ title: post.title, description: post.excerpt, path: `/blogs/${slug}` })
}

export default async function Post({ params }: Props) {
  if (!isEnabled('flutter')) notFound()
  const post = postFor('flutter', (await params).slug)
  if (!post) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.date ?? undefined,
    author: { '@type': 'Person', name: site.name, url: site.url },
    url: `${site.url}/blogs/${post.slug}`,
    keywords: post.tags.join(', ') || undefined,
  }

  return (
    <Frame>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="rise px-6 pt-12 pb-10">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-muted-foreground"
        >
          <Link
            href="/blogs"
            className="hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
          >
            Writings
          </Link>
          <span aria-hidden>/</span>
          <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
            Published
          </span>
        </nav>
        <h1 className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          {post.date && <time dateTime={post.date}>{isoDate(post.date)}</time>}
          <span aria-hidden>|</span>
          <span>{post.minutes} min read</span>
        </p>
        {post.tags.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <li
                key={tag}
                className="rounded border border-border bg-muted/50 px-1.5 py-0.5 text-[10px] text-foreground/75"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
        <div className="prose-web mt-6">
          <RichText value={post.body} />
        </div>
      </article>
      <Hatch />
      <div className="flex w-full items-center justify-between px-6 py-4 text-xs">
        <Link
          href="/blogs"
          className="font-medium hover:underline focus-visible:outline-2 focus-visible:outline-primary"
        >
          ← All writings
        </Link>
        <a
          href="#main"
          className="text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
        >
          Back to top ↑
        </a>
      </div>
      <Hatch />
    </Frame>
  )
}
