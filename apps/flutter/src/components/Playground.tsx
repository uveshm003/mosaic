'use client'

import { useState } from 'react'
import { oklchToHex } from '../lib/color'

// Flutter's starter counter app, rebuilt in the browser to play with: a nod to the demo lab.
export function Playground() {
  const [count, setCount] = useState(0)
  const [hue, setHue] = useState(265)
  const [radius, setRadius] = useState(16)
  const [dark, setDark] = useState(false)

  const container = dark ? `oklch(0.3 0.06 ${String(hue)})` : `oklch(0.92 0.05 ${String(hue)})`
  const surface = dark ? `oklch(0.18 0.02 ${String(hue)})` : `oklch(0.98 0.01 ${String(hue)})`
  const onSurface = dark ? '#e9e9ef' : '#1c1b20'
  const hex = `0xff${oklchToHex(0.6, 0.17, hue)}`

  return (
    <div className="grid gap-6 md:grid-cols-[13rem_1fr]">
      <div
        className="relative mx-auto flex h-[25rem] w-52 flex-col overflow-hidden rounded-[2rem] border-4 border-border transition-colors"
        style={{ background: surface, color: onSurface }}
        role="group"
        aria-label="Flutter counter app preview"
      >
        <div
          className="px-4 pt-8 pb-3 text-sm font-medium transition-colors"
          style={{ background: container }}
        >
          Flutter Demo Home Page
        </div>
        <div className="flex flex-1 flex-col items-center justify-center gap-1 text-center text-xs">
          <p>You have pushed the button this many times:</p>
          <p className="text-4xl font-semibold tabular-nums" aria-live="polite">
            {count}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCount((n) => n + 1)}
          aria-label="Increment"
          className="absolute right-4 bottom-4 grid size-12 place-items-center text-2xl shadow-lg transition-[border-radius,background-color] active:scale-95"
          style={{ background: container, borderRadius: radius, color: onSurface }}
        >
          +
        </button>
      </div>

      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm text-muted-foreground">
            Seed colour
            <input
              type="range"
              min="0"
              max="360"
              value={hue}
              onChange={(e) => setHue(Number(e.target.value))}
              className="mt-2 w-full accent-blue-600"
            />
          </label>
          <label className="block text-sm text-muted-foreground">
            Button corner radius: {radius}px
            <input
              type="range"
              min="0"
              max="24"
              value={radius}
              onChange={(e) => setRadius(Number(e.target.value))}
              className="mt-2 w-full accent-blue-600"
            />
          </label>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={dark}
            onClick={() => setDark((d) => !d)}
            className="rounded-md border border-border px-3 py-1.5 font-mono text-xs transition hover:border-foreground/40 focus-visible:outline-2 focus-visible:outline-primary"
          >
            {dark ? '☾ dark' : '☀ light'}
          </button>
          <button
            type="button"
            onClick={() => setCount(0)}
            className="rounded-md border border-border px-3 py-1.5 font-mono text-xs transition hover:border-foreground/40 focus-visible:outline-2 focus-visible:outline-primary"
          >
            hot restart ↺
          </button>
        </div>
        <pre className="overflow-x-auto rounded-lg border border-border bg-card p-4 font-mono text-[12px] leading-relaxed text-foreground/80">
          <code>
            <span className="text-muted-foreground">{'// what you are seeing, in Flutter\n'}</span>
            {'theme: ThemeData(\n  colorScheme: ColorScheme.fromSeed(\n    seedColor: '}
            <span className="text-blue-700 dark:text-blue-300">{`Color(${hex})`}</span>
            {',\n    brightness: '}
            <span className="text-blue-700 dark:text-blue-300">
              {dark ? 'Brightness.dark' : 'Brightness.light'}
            </span>
            {
              ',\n  ),\n),\n\nFloatingActionButton(\n  shape: RoundedRectangleBorder(\n    borderRadius: BorderRadius.circular('
            }
            <span className="text-blue-700 dark:text-blue-300">{radius}</span>
            {'),\n  ),\n  onPressed: _incrementCounter, '}
            <span className="text-muted-foreground">{`// count = ${String(count)}`}</span>
            {'\n)'}
          </code>
        </pre>
      </div>
    </div>
  )
}
