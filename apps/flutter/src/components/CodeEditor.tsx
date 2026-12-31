'use client'

import { ArrowLeft, Copy, ExternalLink } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { dartPadProject } from '../lib/lab'

const DARTPAD = 'https://dartpad.dev'
/** How long DartPad gets to answer before the visitor is offered the code to paste. */
const PATIENCE = 25_000

const action =
  'inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1.5 text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary'

/**
 * The playground's code in DartPad, to edit and run. It loads only once a visitor asks for it.
 *
 * DartPad says `ready` to the page around it and then takes `sourceCode`. Its own source calls
 * that handshake legacy, so when no `ready` comes the visitor can still copy the code across.
 */
export function CodeEditor({
  code,
  dark,
  onBack,
}: {
  code: string
  dark: boolean
  onBack: () => void
}) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [state, setState] = useState<'loading' | 'ready' | 'silent'>('loading')
  const [copied, setCopied] = useState(false)
  // The editor keeps the theme it opened with: a new address would throw away the visitor's edits.
  const project = dartPadProject(code)
  const [src] = useState(
    `${DARTPAD}/?embed=true&theme=${dark ? 'dark' : 'light'}${project && `&${project}`}`,
  )

  useEffect(() => {
    function receive(event: MessageEvent<unknown>) {
      if (event.origin !== DARTPAD || event.source !== frame.current?.contentWindow) return
      const data = event.data as { type?: unknown } | null
      if (data?.type === 'ready') setState('ready')
    }
    window.addEventListener('message', receive)
    const timer = setTimeout(() => setState((s) => (s === 'loading' ? 'silent' : s)), PATIENCE)
    return () => {
      window.removeEventListener('message', receive)
      clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    if (state !== 'ready') return
    frame.current?.contentWindow?.postMessage({ type: 'sourceCode', sourceCode: code }, DARTPAD)
  }, [state, code])

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-border px-2 py-1.5 text-sm">
        <button type="button" onClick={onBack} className={action}>
          <ArrowLeft className="size-4" aria-hidden />
          Back to the playground
        </button>
        <p role="status" className="mr-auto text-muted-foreground max-sm:order-last max-sm:px-2">
          {state === 'loading' && 'Opening DartPad…'}
          {state === 'ready' && 'This is DartPad. Change the code and press Run.'}
          {state === 'silent' && 'DartPad didn’t take the code. Copy it and paste it there.'}
        </p>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard.writeText(code).then(() => setCopied(true))
          }}
          className={action}
        >
          <Copy className="size-4" aria-hidden />
          {copied ? 'Copied' : 'Copy code'}
        </button>
        <a
          href={`${DARTPAD}/${project && `?${project}`}`}
          target="_blank"
          rel="noopener noreferrer"
          className={action}
        >
          <ExternalLink className="size-4" aria-hidden />
          Open DartPad
        </a>
      </div>
      <iframe
        ref={frame}
        src={src}
        title="DartPad, a code editor for Dart and Flutter"
        allow="clipboard-read; clipboard-write"
        className="w-full grow border-0"
      />
    </div>
  )
}
