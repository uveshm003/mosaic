'use client'

import { useState, type ReactNode } from 'react'
import { cn } from '../cn'
import type { ProjectMedia } from '../media'

export interface ProductRow {
  slug: string
  title: string
  /** On the right: the role, or the main technology of a personal project. */
  aside: string | null
  summary: string | null
  platforms: string[]
  highlights: string[]
  tech: string[]
  links: { label: string; href: string }[]
  drawing: ReactNode
  media: ProjectMedia | undefined
}

/** The video first, then the screenshots, all the same size. Nothing plays by itself. */
function Media({ media }: { media: ProjectMedia }) {
  const [width, height] = media.size
  const frame = 'h-auto w-full rounded-lg border border-border bg-muted'
  return (
    <div>
      <div
        className={cn(
          'grid gap-2.5',
          height > width ? 'grid-cols-2 sm:grid-cols-4' : 'sm:grid-cols-2',
        )}
      >
        <video
          controls
          muted
          loop
          playsInline
          preload="none"
          width={width}
          height={height}
          poster={media.video.poster}
          aria-label={media.video.label}
          className={cn(
            frame,
            // The browser's own controls take the focus, so :focus-visible never matches here.
            'outline-primary focus-within:outline-2 focus-within:outline-offset-2 focus:outline-2',
          )}
        >
          <source src={media.video.src} type="video/mp4" />
        </video>
        {media.shots.map((shot) => (
          // eslint-disable-next-line @next/next/no-img-element -- static export, already sized
          <img
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
            className={frame}
          />
        ))}
      </div>
      {media.note && <p className="mt-1.5 text-[13.5px] text-muted-foreground">{media.note}</p>}
    </div>
  )
}

/** Products as rows that open for the details; the ones with a video start open. With `filter`,
    picking a platform dims the rest. */
export function ProductList({ rows, filter = false }: { rows: ProductRow[]; filter?: boolean }) {
  const [picked, setPicked] = useState('All')
  const order = ['Android', 'iOS', 'Windows', 'macOS', 'Linux', 'Web']
  const platforms = order.filter((p) => rows.some((row) => row.platforms.includes(p)))
  return (
    <>
      {filter && platforms.length > 1 && (
        <div role="group" aria-label="Filter by platform" className="mb-3.5 flex flex-wrap gap-1.5">
          {['All', ...platforms].map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={p === picked}
              onClick={() => setPicked(p)}
              className={cn(
                'cursor-pointer rounded-md border px-3 py-1 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                p === picked
                  ? 'border-primary bg-primary text-on-primary'
                  : 'border-border hover:border-muted-foreground',
              )}
            >
              {p}
            </button>
          ))}
        </div>
      )}
      <div className="divide-y divide-border border-y border-border">
        {rows.map((row) => {
          const off = picked !== 'All' && !row.platforms.includes(picked)
          return (
            <details
              key={row.slug}
              id={row.slug}
              open={row.media !== undefined}
              data-dimmed={off || undefined}
              className={cn('group scroll-mt-20 transition-opacity', off && 'opacity-35')}
            >
              <summary className="flex cursor-pointer list-none flex-col gap-x-4 gap-y-3 py-4 sm:flex-row focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                {row.drawing && <span className="w-32 shrink-0 sm:pt-1">{row.drawing}</span>}
                <div className="grid w-full min-w-0 flex-1 grid-cols-[1fr_auto] gap-x-4 gap-y-0.5">
                  <h3 className="text-[16.5px] font-semibold text-foreground group-hover:text-primary">
                    {row.title}
                  </h3>
                  <span className="text-right text-sm text-muted-foreground">{row.aside}</span>
                  <p className="text-pretty max-sm:col-span-2">{row.summary}</p>
                  <span
                    aria-hidden
                    className="col-start-2 justify-self-end text-xl leading-tight text-muted-foreground max-sm:order-last"
                  >
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">–</span>
                  </span>
                  {filter && row.platforms.length > 0 && (
                    <span className="text-[13.5px] text-muted-foreground sm:col-span-2">
                      {row.platforms.join(', ')}
                    </span>
                  )}
                </div>
              </summary>
              <div className="space-y-2.5 pb-5">
                {row.media && <Media media={row.media} />}
                {row.highlights.length > 0 && (
                  <ul className="list-disc space-y-1 pl-5 marker:text-muted-foreground">
                    {row.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                {row.tech.length > 0 && <p>Built with {row.tech.join(', ')}</p>}
                {row.links.length > 0 && (
                  <p className="flex flex-wrap gap-x-4">
                    {row.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-primary"
                      >
                        {l.label}
                      </a>
                    ))}
                  </p>
                )}
              </div>
            </details>
          )
        })}
      </div>
    </>
  )
}
