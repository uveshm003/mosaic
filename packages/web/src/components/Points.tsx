'use client'

import { useId, useState } from 'react'

/** Lists up to FULL points long are shown whole; a longer one starts with its first FIRST. */
const FULL = 6
const FIRST = 4

/** The points of a job or a project. `of` says whose they are, for the button's name. */
export function Points({ items, of }: { items: string[]; of: string }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const folds = items.length > FULL
  const label = open ? 'Show fewer' : `Show ${String(items.length - FIRST)} more`
  return (
    <>
      <ul id={id} className="list-disc space-y-1.5 pl-5 text-[16px] marker:text-primary">
        {items.map((item, i) => (
          <li key={item} hidden={folds && !open && i >= FIRST} className="pl-1 text-pretty">
            {item}
          </li>
        ))}
      </ul>
      {folds && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          aria-label={`${label}, ${of}`}
          onClick={() => setOpen(!open)}
          className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-[7px] border border-border px-3.5 py-1.5 text-[15px] font-semibold text-foreground hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {label}
          <svg
            viewBox="0 0 12 12"
            aria-hidden
            className={`size-3 fill-none stroke-current stroke-[1.6] text-muted-foreground ${open ? 'rotate-180' : ''}`}
          >
            <path d="M2 4.25 6 8.25 10 4.25" />
          </svg>
        </button>
      )}
    </>
  )
}
