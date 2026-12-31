'use client'

import { cn } from '@mosaic/web'
import { useRef, type Ref } from 'react'

/** A Flutter web build in a frame. `onReady` runs once Flutter has drawn its first frame. */
export function FlutterFrame({
  src,
  title,
  ready,
  onReady,
  frameRef,
  className,
}: {
  src: string
  title: string
  ready: boolean
  onReady: () => void
  frameRef?: Ref<HTMLIFrameElement>
  className?: string
}) {
  const watching = useRef(false)
  return (
    <>
      <iframe
        ref={frameRef}
        src={src}
        title={title}
        allow="clipboard-write; fullscreen"
        onLoad={(event) => {
          const inside = event.currentTarget.contentWindow
          if (!inside || watching.current) return
          watching.current = true
          if (inside.document.querySelector('flutter-view')) onReady()
          else inside.addEventListener('flutter-first-frame', onReady, { once: true })
        }}
        className={cn('absolute inset-0 size-full border-0', className)}
      />
      {!ready && (
        <div
          role="status"
          className="absolute inset-0 grid place-content-center justify-items-center gap-3 bg-background text-sm text-muted-foreground"
        >
          <span className="size-6 animate-spin rounded-full border-2 border-border border-t-primary" />
          Loading Flutter, about 2.5 MB
        </div>
      )}
    </>
  )
}
