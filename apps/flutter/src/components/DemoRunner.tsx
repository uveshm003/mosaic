'use client'

import { Play } from 'lucide-react'
import { useState } from 'react'

// A real Flutter web build. Nothing loads until the visitor presses Run: the poster is a
// screenshot, and the iframe (engine and app, a few MB) only mounts on click.
export function DemoRunner({ title, src, poster }: { title: string; src: string; poster: string }) {
  const [running, setRunning] = useState(false)
  return (
    <div className="relative h-[min(36rem,80svh)] w-full overflow-hidden rounded-xl border border-border bg-card">
      {running ? (
        <iframe
          src={src}
          title={`${title}, a Flutter web demo`}
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={poster}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover object-top opacity-70"
          />
          <div className="absolute inset-0 grid place-items-center bg-background/50">
            <button
              type="button"
              onClick={() => setRunning(true)}
              className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Play className="size-4" aria-hidden />
              Run {title}
            </button>
          </div>
        </>
      )}
    </div>
  )
}
