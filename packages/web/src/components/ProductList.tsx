'use client'

import { useState } from 'react'
import { cn } from '../cn'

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
}

/** Products as rows that open for the details. With `filter`, picking a platform dims the rest. */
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
              data-dimmed={off || undefined}
              className={cn('group scroll-mt-20 transition-opacity', off && 'opacity-35')}
            >
              <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] gap-x-4 gap-y-0.5 py-4 focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                <h3 className="text-[16.5px] font-semibold text-foreground group-hover:text-primary">
                  {row.title}
                </h3>
                <span className="text-right text-sm text-muted-foreground">{row.aside}</span>
                <p className="text-pretty">{row.summary}</p>
                <span
                  aria-hidden
                  className="justify-self-end text-xl leading-tight text-muted-foreground"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">–</span>
                </span>
                {filter && row.platforms.length > 0 && (
                  <span className="col-span-2 text-[13.5px] text-muted-foreground">
                    {row.platforms.join(', ')}
                  </span>
                )}
              </summary>
              <div className="space-y-2.5 pb-5">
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
