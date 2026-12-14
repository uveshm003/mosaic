import { BlogCard, cellClass } from '@mosaic/web'
import type { CardPost } from '../lib/view'

/** Posts as cards, two across. */
export function PostGrid({ posts, level }: { posts: CardPost[]; level?: 2 | 3 | undefined }) {
  return (
    <ul className="grid w-full grid-cols-1 md:grid-cols-2">
      {posts.map((p, i) => (
        <li key={p.id} className="flex">
          <BlogCard
            level={level}
            href={p.href}
            title={p.title}
            excerpt={p.excerpt}
            minutes={p.minutes}
            tags={p.tags}
            className={`w-full ${cellClass(i)}`}
          />
        </li>
      ))}
    </ul>
  )
}
