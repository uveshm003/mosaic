'use client'

import { Play } from 'lucide-react'
import { useState } from 'react'
import { FlutterFrame } from './FlutterFrame'

// A real Flutter web build. Nothing loads until the visitor presses Run: the poster is a
// screenshot, and the iframe (engine and app, a few MB) only mounts on click.
export function DemoRunner({ title, src, poster }: { title: string; src: string; poster: string }) {
  const [state, setState] = useState<'idle' | 'loading' | 'ready'>('idle')
  return (
    <div className="relative h-[min(40rem,80svh)] w-full overflow-hidden rounded-xl border border-border bg-card">
      {state === 'idle' ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={poster}
            alt=""
            decoding="async"
            className="absolute inset-0 size-full object-cover object-top"
          />
          <div className="absolute inset-0 grid place-items-center bg-background/60">
            <button
              type="button"
              onClick={() => setState('loading')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-[7px] bg-primary px-4.5 py-2 font-semibold text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Play className="size-4" aria-hidden />
              Run {title}
            </button>
          </div>
        </>
      ) : (
        <FlutterFrame
          src={src}
          title={`${title}, a Flutter web app`}
          ready={state === 'ready'}
          onReady={() => setState('ready')}
        />
      )}
    </div>
  )
}
