import { RichText } from '@mosaic/ui'
import type { ReactNode } from 'react'
import { PenTool } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BlogCard } from '../components/BlogCard'
import { Frame, Hatch } from '../components/Frame'
import { cellClass } from '../components/grid'
import { PageHead } from '../components/Section'
import { isEnabled, isoDate, postFor, postsFor, type PostView } from '../content'
import { pageMetadata, type SiteConfig } from '../site'

/** Posts as cards, two across. */
export function BlogGrid({ posts, level }: { posts: PostView[]; level?: 2 | 3 | undefined }) {
  return (
    <div className="grid w-full grid-cols-1 md:grid-cols-2">
      {posts.map((post, i) => (
        <BlogCard
          level={level}
          key={post.slug}
          href={`/blogs/${post.slug}`}
          title={post.title}
          excerpt={post.excerpt}
          minutes={post.minutes}
          tags={post.tags.slice(0, 3)}
          className={cellClass(i)}
        />
      ))}
    </div>
  )
}

/** The Writings page. Hidden until the first post (the nav and home page leave it out too). */
export function BlogsIndex({ site, caption }: { site: SiteConfig; caption: string }) {
  if (!isEnabled(site.key)) notFound()
  const posts = postsFor(site.key)
  if (posts.length === 0) notFound()
  return (
    <Frame>
      <PageHead icon={<PenTool />} title="Writings" caption={caption} />
      <Hatch />
      <BlogGrid posts={posts} level={2} />
      <Hatch />
    </Frame>
  )
}

export function postParams(site: SiteConfig) {
  const slugs = isEnabled(site.key) ? postsFor(site.key).map(({ slug }) => ({ slug })) : []
  return slugs.length > 0 ? slugs : [{ slug: '_' }]
}

export function postMetadata(site: SiteConfig, slug: string): Metadata {
  const post = isEnabled(site.key) ? postFor(site.key, slug) : null
  if (!post) return {}
  return pageMetadata(site, {
    title: post.title,
    description: post.excerpt,
    path: `/blogs/${slug}`,
  })
}

/** One post. */
export function PostDetail({
  site,
  slug,
  label,
  extra,
}: {
  site: SiteConfig
  slug: string
  /** A line under the title, such as a teardown's "Independent analysis" note. */
  label?: string | null
  /** A site's own sections, after the post (the Product site's canvases). */
  extra?: ReactNode
}) {
  if (!isEnabled(site.key)) notFound()
  const post = postFor(site.key, slug)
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
        {label && (
          <p className="mt-4 inline-block rounded-md border border-border px-2.5 py-1 text-xs font-medium">
            {label}
          </p>
        )}
        <div className="prose-web mt-6">
          <RichText value={post.body} />
        </div>
      </article>
      {extra}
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
