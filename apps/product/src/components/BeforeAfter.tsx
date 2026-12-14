'use client'

import type { ProductCanvas } from '@mosaic/web/content'
import { useId, useState } from 'react'

type Comparison = NonNullable<ProductCanvas['comparison']>

function Side({
  title,
  points,
  image,
  tone,
}: {
  title: string | null
  points: string[]
  image: string | null
  tone: 'before' | 'after'
}) {
  const after = tone === 'after'
  return (
    <div
      className={`absolute inset-0 flex p-5 sm:p-8 ${after ? 'justify-end bg-emerald-50 dark:bg-emerald-950' : 'bg-card'}`}
    >
      {/* Each side keeps to its own half, so both read at the default split. */}
      <div
        className={`flex flex-col ${image ? 'w-full' : 'w-[46%]'} ${after && !image ? 'items-end text-right' : ''}`}
      >
        <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          {tone}
        </p>
        {title && <p className="mt-1 text-lg font-semibold tracking-tight sm:text-2xl">{title}</p>}
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element -- static export, no optimizer
          <img
            src={image}
            alt={title ?? tone}
            className="mt-4 min-h-0 flex-1 rounded-md object-contain"
          />
        ) : (
          <ul className="mt-4 space-y-2.5">
            {points.map((p) => (
              <li
                key={p}
                className={`flex gap-2.5 text-sm sm:text-base ${after ? 'flex-row-reverse' : ''}`}
              >
                <span
                  aria-hidden
                  className={
                    after ? 'text-emerald-700 dark:text-emerald-400' : 'text-muted-foreground'
                  }
                >
                  {after ? '✓' : '✕'}
                </span>
                {p}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

// Drag to compare the product as it was with what it became.
export function BeforeAfter({ comparison }: { comparison: Comparison }) {
  const [split, setSplit] = useState(50)
  const id = useId()
  return (
    <figure>
      <div className="relative h-[24rem] overflow-hidden rounded-md border border-border sm:h-[21rem]">
        <Side
          title={comparison.beforeTitle}
          points={comparison.before}
          image={comparison.beforeImage}
          tone="before"
        />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${String(split)}%)` }}>
          <Side
            title={comparison.afterTitle}
            points={comparison.after}
            image={comparison.afterImage}
            tone="after"
          />
        </div>
        <span
          aria-hidden
          className="absolute inset-y-0 w-0.5 bg-foreground"
          style={{ left: `${String(split)}%` }}
        >
          <span className="absolute top-1/2 left-1/2 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-foreground font-mono text-xs text-background">
            ⇆
          </span>
        </span>
      </div>
      <label htmlFor={id} className="sr-only">
        Compare before and after
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        aria-valuetext={`${String(100 - split)}% after shown`}
        className="mt-3 w-full accent-foreground"
      />
      <figcaption className="flex justify-between font-mono text-[11px] text-muted-foreground">
        <span>← before</span>
        <span>after →</span>
      </figcaption>
    </figure>
  )
}
