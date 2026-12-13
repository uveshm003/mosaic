import { BlogCard, cellClass, Frame, Hatch, PageHead } from '@mosaic/web'
import { isEnabled, postsFor } from '@mosaic/web/content'
import { PenTool } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { pageMetadata } from '../../lib/seo'

const caption =
  'Notes from building Flutter apps: cross-platform architecture, hardware over BLE, offline data and performance.'

export function generateMetadata(): Metadata {
  return pageMetadata({ title: 'Writings', description: caption, path: '/blogs' })
}

export default function Blogs() {
  if (!isEnabled('flutter')) notFound()
  const posts = postsFor('flutter')
  // Writing stays hidden until the first post (the nav and home page leave it out too).
  if (posts.length === 0) notFound()
  return (
    <Frame>
      <PageHead icon={<PenTool />} title="Writings" caption={caption} />
      <Hatch />
      <div className="grid w-full grid-cols-1 md:grid-cols-2">
        {posts.map((post, i) => (
          <BlogCard
            level={2}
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
      <Hatch />
    </Frame>
  )
}
