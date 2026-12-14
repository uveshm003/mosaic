import { ArrowUpRight, Clock } from 'lucide-react'
import Link from 'next/link'
import { cn } from '../cn'

export interface BlogCardProps {
  href: string
  title: string
  excerpt?: string | null
  minutes: number
  tags: string[]
  className?: string
  /** The title's heading level: 3 under a section heading, 2 on a page of only these cards. */
  level?: 2 | 3 | undefined
}

/** One post: read time, title, a two-line excerpt, tags and "Read Article". */
export function BlogCard({
  href,
  title,
  excerpt,
  minutes,
  tags,
  className,
  level = 3,
}: BlogCardProps) {
  const Heading = level === 2 ? 'h2' : 'h3'
  return (
    <Link
      href={href}
      className={cn(
        'group relative block w-full divide-y-2 divide-dashed divide-border focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary',
        className,
      )}
    >
      <div className="flex w-full items-center justify-between px-4 py-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <Clock className="size-3" aria-hidden />
          {minutes} min read
        </span>
      </div>
      <div className="w-full p-4">
        <Heading className="line-clamp-2 min-h-[2.5rem] text-sm font-medium">{title}</Heading>
        <p className="mt-1 line-clamp-2 min-h-[2.5rem] text-sm text-muted-foreground">{excerpt}</p>
        {tags.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-foreground/75"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="w-full">
        <span className="flex items-center justify-between px-4 py-3 text-sm text-foreground/80 transition-colors group-hover:bg-muted/50 group-hover:text-foreground">
          Read Article
          <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  )
}
