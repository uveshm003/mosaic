'use client'

import { Maximize2, Play } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { dartPadProject, demoSrc, isPlace, starts } from '../lib/lab'
import { CodeEditor } from './CodeEditor'
import { FlutterFrame } from './FlutterFrame'

const isDark = () => document.documentElement.classList.contains('dark')

/** Puts the open place in the address, so it can be shared, without a step in the history. */
function remember(place: string) {
  const { pathname, search } = window.location
  const address = pathname + search + (place ? `#${place}` : '')
  // Next keeps its own state in the history entry.
  window.history.replaceState(window.history.state, '', address)
}

/**
 * The Flutter playground (demos/flutter/playground), which loads when a visitor opens it.
 *
 * The page and the app talk with postMessage on this origin: the app reports what's open, which
 * goes in the address after the #, and the page passes on its theme and the places to open.
 * The app's half is lib/src/host_web.dart.
 */
export function PlaygroundFrame() {
  const box = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [src, setSrc] = useState<string | null>(null)
  const [ready, setReady] = useState(false)
  const [code, setCode] = useState<string | null>(null)
  const [editing, setEditing] = useState(false)
  const [dark, setDark] = useState(false)

  /** Asked for while the app was still loading. */
  const waiting = useRef<string | null>(null)

  const send = useCallback((message: Record<string, string>) => {
    frame.current?.contentWindow?.postMessage(message, window.location.origin)
  }, [])

  const open = useCallback(
    (place: string) => {
      setEditing(false)
      remember(place)
      waiting.current = place
      // The first place goes in the app's address, since the app isn't there to hear it yet.
      setSrc((now) => {
        if (now !== null) return now
        const query = new URLSearchParams({ theme: isDark() ? 'dark' : 'light', open: place })
        return `${demoSrc('playground')}?${query.toString()}`
      })
      send({ type: 'open', place })
      box.current?.scrollIntoView({ block: 'center' })
    },
    [send],
  )

  // A link to a place opens it, on arrival and when the address changes on this page.
  useEffect(() => {
    function follow() {
      const place = window.location.hash.slice(1)
      if (isPlace(place)) open(place)
    }
    // After the first paint, so the page is never blank while Flutter loads.
    const timer = setTimeout(follow)
    window.addEventListener('hashchange', follow)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('hashchange', follow)
    }
  }, [open])

  useEffect(() => {
    function receive(event: MessageEvent<unknown>) {
      if (event.origin !== window.location.origin) return
      if (event.source !== frame.current?.contentWindow) return
      const data = event.data as Record<string, unknown> | null
      if (data?.from !== 'playground') return
      if (data.type === 'ready') {
        setReady(true)
        if (waiting.current !== null) send({ type: 'open', place: waiting.current })
        send({ type: 'theme', theme: isDark() ? 'dark' : 'light' })
      }
      if (data.type === 'place' && typeof data.place === 'string') remember(data.place)
      if (data.type === 'edit' && typeof data.code === 'string') {
        setCode(data.code)
        setDark(isDark())
        setEditing(true)
      }
    }
    window.addEventListener('message', receive)
    return () => window.removeEventListener('message', receive)
  }, [send])

  // The site's theme button changes a class on <html>.
  useEffect(() => {
    const observer = new MutationObserver(() =>
      send({ type: 'theme', theme: isDark() ? 'dark' : 'light' }),
    )
    observer.observe(document.documentElement, { attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [send])

  return (
    <div>
      <div
        ref={box}
        className="relative h-[min(47rem,86svh)] overflow-hidden rounded-xl border border-border bg-background"
      >
        {src === null ? (
          <>
            {['light', 'dark'].map((theme) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={theme}
                src={`/posters/playground-${theme}.webp`}
                alt=""
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 size-full object-cover object-left-top ${theme === 'dark' ? 'hidden dark:block' : 'dark:hidden'}`}
              />
            ))}
            <div className="absolute inset-0 grid place-items-center bg-background/60">
              <button
                type="button"
                onClick={() => open('')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-[7px] bg-primary px-5 py-2.5 font-semibold text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Play className="size-4" aria-hidden />
                Open the playground
              </button>
            </div>
          </>
        ) : (
          <FlutterFrame
            frameRef={frame}
            src={src}
            title="Flutter playground"
            ready={ready}
            onReady={() => setReady(true)}
            // Kept while the editor is open, so nothing is lost on the way back.
            className={editing ? 'invisible' : ''}
          />
        )}
        {code !== null && (
          <div className={editing ? undefined : 'hidden'}>
            <CodeEditor
              // Another kind of project needs a new DartPad.
              key={dartPadProject(code)}
              code={code}
              dark={dark}
              onBack={() => setEditing(false)}
            />
          </div>
        )}
      </div>
      <div className="mt-3.5 flex flex-wrap items-center gap-1.5 text-sm">
        <span className="mr-1 text-muted-foreground">Start with</span>
        {starts.map((s) => (
          <button
            key={s.place}
            type="button"
            onClick={() => open(s.place)}
            className="cursor-pointer rounded-md border border-border px-3 py-1 text-foreground hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {s.label}
          </button>
        ))}
        {src !== null && (
          <button
            type="button"
            onClick={() => void box.current?.requestFullscreen()}
            className="ml-auto inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary max-sm:hidden"
          >
            <Maximize2 className="size-3.5" aria-hidden />
            Full screen
          </button>
        )}
      </div>
    </div>
  )
}
