'use client'

import { useState } from 'react'
import { cn } from '../cn'

export interface TechGroup {
  label: string
  items: { name: string; color: string }[]
}

/** Filter tabs over the tech chips, each with its brand-coloured dot. */
export function TechStack({ groups }: { groups: TechGroup[] }) {
  const [selected, setSelected] = useState('All')
  const all = groups.flatMap((g) => g.items)
  // A name can sit in two groups; "All" lists it once.
  const unique = all.filter((item, i) => all.findIndex((other) => other.name === item.name) === i)
  const shown =
    selected === 'All' ? unique : (groups.find((g) => g.label === selected)?.items ?? [])
  const tabs = ['All', ...groups.map((g) => g.label)]

  return (
    <>
      <div
        role="group"
        aria-label="Filter by area"
        className="flex w-full flex-wrap items-center gap-1 border-b-2 border-dashed border-border p-4"
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={tab === selected}
            onClick={() => setSelected(tab)}
            className={cn(
              'cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-primary',
              tab === selected
                ? 'border-dashed border-border bg-background'
                : 'border-transparent text-foreground/80 hover:text-foreground',
            )}
          >
            {tab}
          </button>
        ))}
      </div>
      <ul className="flex w-full flex-wrap gap-2 p-4" aria-live="polite">
        {shown.map((item) => (
          <li
            key={item.name}
            className="group flex items-center gap-2 rounded-md border border-dashed border-border px-3 py-1.5 text-xs transition-colors hover:border-solid hover:bg-muted/40"
          >
            <span
              aria-hidden
              className="size-2 shrink-0 rounded-full transition-transform duration-200 group-hover:scale-125"
              style={{ backgroundColor: item.color }}
            />
            {item.name}
          </li>
        ))}
      </ul>
    </>
  )
}
