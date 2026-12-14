'use client'

import type { ProductCanvas } from '@mosaic/web/content'
import Link from 'next/link'
import { useState } from 'react'

export type Decision = ProductCanvas['decisions'][number] & {
  from?: { title: string; href: string }
}

// The calls made along the way: open one to see what was on the table, what was chosen, and why.
export function DecisionLog({ decisions }: { decisions: Decision[] }) {
  const [open, setOpen] = useState(0)
  return (
    <ol className="w-full">
      {decisions.map((d, n) => {
        const on = n === open
        return (
          <li
            key={`${d.question}-${String(n)}`}
            className="border-b-2 border-dashed border-border last:border-b-0"
          >
            <button
              type="button"
              aria-expanded={on}
              onClick={() => setOpen(on ? -1 : n)}
              className="flex w-full items-start gap-4 px-6 py-4 text-left hover:bg-muted/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
            >
              <span className="mt-0.5 font-mono text-xs text-muted-foreground">
                D{String(n + 1).padStart(2, '0')}
              </span>
              <span className="flex-1 text-base font-medium">{d.question}</span>
              <span
                aria-hidden
                className={`font-mono text-muted-foreground transition-transform ${on ? 'rotate-45' : ''}`}
              >
                +
              </span>
            </button>
            {on && (
              <div className="grid gap-4 px-6 pb-5 sm:pl-14 md:grid-cols-[1fr_1.3fr]">
                <ul className="space-y-1.5">
                  {d.options.map((o) => {
                    const chosen = o === d.chosen
                    return (
                      <li
                        key={o}
                        className={`flex items-center gap-2.5 rounded-md border px-3 py-1.5 text-sm ${chosen ? 'border-emerald-600/50 bg-emerald-500/10 font-medium dark:border-emerald-400/50' : 'border-dashed border-border text-muted-foreground line-through decoration-muted-foreground/50'}`}
                      >
                        <span aria-hidden className="font-mono text-xs">
                          {chosen ? '✓' : '·'}
                        </span>
                        {o}
                        {chosen && <span className="sr-only">(chosen)</span>}
                      </li>
                    )
                  })}
                </ul>
                <div className="text-sm leading-relaxed">
                  {d.why && (
                    <p>
                      <span className="font-medium">Why: </span>
                      <span className="text-muted-foreground">{d.why}</span>
                    </p>
                  )}
                  {d.from && (
                    <Link
                      href={d.from.href}
                      className="mt-3 inline-block font-mono text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      from {d.from.title} →
                    </Link>
                  )}
                </div>
              </div>
            )}
          </li>
        )
      })}
    </ol>
  )
}
