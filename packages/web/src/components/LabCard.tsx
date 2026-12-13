import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '../cn'

export interface LabCardProps {
  href: string
  number: number
  title: string
  text: string
  tags: string[]
  image?: string | null
  /** Drawn in the preview square when there's no image. */
  preview?: ReactNode
  className?: string
  /** The title's heading level: 3 under a section heading, 2 on a page of only these cards. */
  level?: 2 | 3
}

export const expLabel = (n: number) => `Exp / ${String(n).padStart(2, '0')}`

/** One lab experiment: a square preview, its number, title, a line and tags. */
export function LabCard({
  href,
  number,
  title,
  text,
  tags,
  image,
  preview,
  className,
  level = 3,
}: LabCardProps) {
  const Heading = level === 2 ? 'h2' : 'h3'
  return (
    <Link
      href={href}
      className={cn(
        'group block focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary',
        className,
      )}
    >
      <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-muted/50 p-4 sm:aspect-square">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt=""
            loading="lazy"
            decoding="async"
            className="max-h-[85%] max-w-[85%] rounded-xl border border-border object-contain shadow-sm transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          preview
        )}
      </div>
      <div className="w-full border-b-2 border-dashed border-border" />
      <div className="flex w-full flex-col gap-2 p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            {expLabel(number)}
          </span>
          <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
        </div>
        <Heading className="mt-2 text-sm font-semibold">{title}</Heading>
        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{text}</p>
        <ul className="mt-3 flex flex-wrap items-center gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-border bg-muted/50 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  )
}
