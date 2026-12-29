'use client'

import { useState } from 'react'

/** The email address in the facts table; a click copies it. */
export function CopyText({ text }: { text: string }) {
  const [state, setState] = useState<'Copy' | 'Copied' | 'Copy failed'>('Copy')
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setState('Copied')
    } catch {
      setState('Copy failed')
    }
    setTimeout(() => setState('Copy'), 1500)
  }
  return (
    <button
      type="button"
      onClick={() => void copy()}
      className="cursor-pointer text-left break-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {text}
      <span role="status" className="ml-2 text-[13px] text-muted-foreground">
        {state}
      </span>
    </button>
  )
}
