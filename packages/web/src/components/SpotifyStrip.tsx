'use client'

import { ArrowUpRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { SpotifyIcon } from './brand-icons'
import { Hatch } from './Frame'

export interface Track {
  playing: boolean
  title: string
  artists: string
  album: string
  image: string | null
  url: string
}

type State = { kind: 'loading' } | { kind: 'ready'; track: Track } | { kind: 'gone' }

const text = (value: unknown) => (typeof value === 'string' ? value : '')

/** An https URL on one of the given hosts, or null. */
function safeUrl(value: unknown, hosts: RegExp): string | null {
  try {
    const url = new URL(text(value))
    return url.protocol === 'https:' && hosts.test(url.hostname) ? url.href : null
  } catch {
    return null
  }
}

/**
 * The Worker's answer, checked: it comes over the network, so its links are used only if they
 * point at Spotify over https.
 */
export function parseTrack(data: unknown): Track | null {
  if (typeof data !== 'object' || data === null) return null
  const d = data as Record<string, unknown>
  const title = text(d.title)
  if (!title) return null
  return {
    playing: d.playing === true,
    title,
    artists: text(d.artists),
    album: text(d.album),
    image: safeUrl(d.image, /^i\.scdn\.co$|\.spotifycdn\.com$/),
    url: safeUrl(d.url, /^open\.spotify\.com$/) ?? 'https://open.spotify.com',
  }
}

/**
 * What I last listened to, from the Spotify Worker (workers/spotify). Shows a skeleton while it
 * loads and leaves the page, with its band, if the Worker can't answer.
 */
export function SpotifyStrip({ endpoint }: { endpoint: string }) {
  const [state, setState] = useState<State>({ kind: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    fetch(endpoint, { signal: controller.signal })
      .then((response) => (response.ok ? (response.json() as Promise<unknown>) : null))
      .then((data) => {
        const track = parseTrack(data)
        setState(track ? { kind: 'ready', track } : { kind: 'gone' })
      })
      .catch((error: unknown) => {
        if ((error as Error).name !== 'AbortError') setState({ kind: 'gone' })
      })
    return () => controller.abort()
  }, [endpoint])

  if (state.kind === 'gone') return null

  return (
    <>
      <section
        aria-label="Music"
        aria-busy={state.kind === 'loading'}
        className="flex w-full flex-wrap items-center gap-3 bg-gradient-to-r from-transparent via-transparent to-slate-200/70 p-4 dark:to-slate-800/40"
      >
        {state.kind === 'loading' ? (
          <>
            <div className="size-12 shrink-0 animate-pulse rounded-sm bg-muted" />
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-20 animate-pulse rounded-sm bg-muted" />
                <div className="size-1.5 animate-pulse rounded-full bg-muted" />
              </div>
              <div className="h-3.5 w-40 animate-pulse rounded-sm bg-muted" />
            </div>
          </>
        ) : (
          <>
            {state.track.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={state.track.image}
                alt={`${state.track.album} cover`}
                width={48}
                height={48}
                className="size-12 shrink-0 rounded-sm border border-border object-cover"
              />
            ) : (
              <span
                aria-hidden
                className="grid size-12 shrink-0 place-items-center rounded-sm bg-muted"
              >
                <SpotifyIcon className="size-5" />
              </span>
            )}
            <div className="flex min-w-0 flex-col gap-1">
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                {state.track.playing ? 'Now Playing' : 'Last Played'}
                <span
                  aria-hidden
                  className={
                    state.track.playing
                      ? 'size-1.5 animate-pulse rounded-full bg-[#1DB954]'
                      : 'size-1.5 rounded-full bg-muted-foreground/60'
                  }
                />
              </p>
              <p className="truncate text-sm">
                <span className="font-medium">{state.track.title}</span>{' '}
                <span className="text-muted-foreground">by</span> {state.track.artists}
              </p>
            </div>
          </>
        )}
        <a
          href={state.kind === 'ready' ? state.track.url : 'https://open.spotify.com'}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-auto ml-auto flex w-fit items-center gap-1.5 text-xs font-medium focus-visible:outline-2 focus-visible:outline-primary sm:text-sm"
        >
          <SpotifyIcon className="size-4" />
          Open in Spotify
          <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </section>
      <Hatch />
    </>
  )
}
