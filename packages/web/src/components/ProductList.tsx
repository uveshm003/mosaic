'use client'

import { useState, type ReactNode } from 'react'
import { cn } from '../cn'
import type { ProjectMedia } from '../media'

export interface ProductRow {
  slug: string
  title: string
  /** The role and the employer; nothing for a personal project. */
  role: string | null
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
          <a
            key={shot.src}
            href={shot.src}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, already sized */}
            <img
              src={shot.src}
              alt={shot.alt}
              width={width}
              height={height}
              loading="lazy"
              decoding="async"
              className={cn(frame, 'hover:border-primary')}
            />
          </a>
        ))}
      </div>
      {media.note && <p className="mt-1.5 text-[13.5px] text-muted-foreground">{media.note}</p>}
    </div>
  )
}

const chip = 'rounded-[5px] border border-border bg-muted px-2 text-sm leading-6'

function Product({ row }: { row: ProductRow }) {
  return (
    <article
      id={row.slug}
      aria-labelledby={`${row.slug}-title`}
      className="scroll-mt-20 rounded-xl border border-border bg-card p-5 sm:p-7"
    >
      <div className="flex flex-col gap-x-6 gap-y-4 sm:flex-row sm:items-center">
        {row.drawing && <span className="w-40 shrink-0 sm:w-44">{row.drawing}</span>}
        <div className="min-w-0">
          <h3
            id={`${row.slug}-title`}
            className="text-[22px] leading-tight font-semibold tracking-tight text-foreground"
          >
            {row.title}
          </h3>
          {row.role && <p className="mt-1 text-muted-foreground">{row.role}</p>}
          {row.platforms.length > 0 && (
            <ul aria-label="Platforms" className="mt-2.5 flex flex-wrap gap-1.5">
              {row.platforms.map((p) => (
                <li key={p} className={chip}>
                  {p}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <p className="mt-4 text-[17px] text-pretty text-foreground">{row.summary}</p>
      {row.media && (
        <div className="mt-5">
          <Media media={row.media} />
        </div>
      )}
      {row.highlights.length > 0 && (
        <>
          <h4 className="mt-5 mb-2 font-semibold text-foreground">
            {row.role ? 'What I did' : 'Features and details'}
          </h4>
          <ul className="list-disc space-y-1.5 pl-5 text-[16px] marker:text-primary">
            {row.highlights.map((h) => (
              <li key={h} className="pl-1 text-pretty">
                {h}
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-border pt-5">
        {row.tech.length > 0 && (
          <ul aria-label="Built with" className="flex flex-wrap gap-1.5">
            {row.tech.map((t) => (
              <li key={t} className={chip}>
                {t}
              </li>
            ))}
          </ul>
        )}
        {row.links.length > 0 && (
          <p className="flex flex-wrap gap-2">
            {row.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${l.label}, ${row.title}`}
                className="inline-flex gap-2 rounded-[7px] border border-border px-3.5 py-1.5 font-semibold text-foreground hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {l.label}
                <span aria-hidden className="text-muted-foreground">
                  ↗
                </span>
              </a>
            ))}
          </p>
        )}
      </div>
    </article>
  )
}

/** Products one below the other, with everything about them. With `filter`, picking a platform
    leaves only the products on it. */
export function ProductList({ rows, filter = false }: { rows: ProductRow[]; filter?: boolean }) {
  const [picked, setPicked] = useState('All')
  const order = ['Android', 'iOS', 'Windows', 'macOS', 'Linux', 'Web']
  const platforms = order.filter((p) => rows.some((row) => row.platforms.includes(p)))
  const shown = rows.filter((row) => picked === 'All' || row.platforms.includes(picked))
  return (
    <>
      {filter && platforms.length > 1 && (
        <div role="group" aria-label="Filter by platform" className="mb-4 flex flex-wrap gap-1.5">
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
          <span role="status" className="self-center pl-1.5 text-sm text-muted-foreground">
            {picked !== 'All' && `${String(shown.length)} of ${String(rows.length)}`}
          </span>
        </div>
      )}
      <div className="space-y-5">
        {shown.map((row) => (
          <Product key={row.slug} row={row} />
        ))}
      </div>
    </>
  )
}
