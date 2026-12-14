'use client'

import type { ProductCanvas } from '@mosaic/web/content'
import { useId, useState } from 'react'

// Scrub through the user's journey: each stage shows what they do, where it hurts and the fix.
export function JourneyMap({ journey }: { journey: ProductCanvas['journey'] }) {
  const [i, setI] = useState(0)
  const id = useId()
  const step = journey[i]
  if (!step) return null

  const notes = [
    { label: 'They', text: step.userDoes, tone: 'border-border bg-card' },
    {
      label: 'It hurts',
      text: step.pain,
      tone: 'border-red-500/40 bg-red-500/5 dark:border-red-400/40',
    },
    {
      label: 'The fix',
      text: step.fix,
      tone: 'border-emerald-600/40 bg-emerald-500/5 dark:border-emerald-400/40',
    },
  ].filter((n): n is { label: string; text: string; tone: string } => Boolean(n.text))

  return (
    <div className="overflow-hidden rounded-md border border-border bg-card">
      <ol
        className="relative grid gap-2 px-4 pt-6 pb-3 sm:px-6"
        style={{ gridTemplateColumns: `repeat(${String(journey.length)}, minmax(0, 1fr))` }}
      >
        <span
          aria-hidden
          className="absolute top-[2.75rem] right-[10%] left-[10%] border-t-2 border-dashed border-border"
        />
        {journey.map((s, n) => (
          <li key={s.stage} className="relative flex flex-col items-center text-center">
            <button
              type="button"
              onClick={() => setI(n)}
              aria-current={n === i ? 'step' : undefined}
              className={`relative z-10 grid size-10 place-items-center rounded-full border-2 font-mono text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${n === i ? 'border-foreground bg-foreground text-background' : n < i ? 'border-foreground bg-background text-foreground' : 'border-border bg-background text-muted-foreground hover:border-foreground'}`}
            >
              {n + 1}
            </button>
            <span
              className={`mt-2 text-xs font-medium ${n === i ? 'text-foreground' : 'text-muted-foreground'}`}
            >
              {s.stage}
            </span>
          </li>
        ))}
      </ol>
      <div className="px-4 pb-3 sm:px-6">
        <label htmlFor={id} className="sr-only">
          Journey stage
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={journey.length - 1}
          value={i}
          onChange={(e) => setI(Number(e.target.value))}
          aria-valuetext={`${String(i + 1)} of ${String(journey.length)}: ${step.stage}`}
          className="w-full accent-foreground"
        />
      </div>
      <div className="grid gap-3 border-t-2 border-dashed border-border p-4 sm:grid-cols-3 sm:p-6">
        {notes.map((n) => (
          <div key={n.label} className={`rounded-md border border-dashed p-4 ${n.tone}`}>
            <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
              {n.label}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed">{n.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
