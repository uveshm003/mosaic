'use client'

import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { GmailIcon } from './brand-icons'

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }
  return (
    <button
      type="button"
      onClick={() => void copy()}
      aria-label={copied ? 'Email address copied' : `Copy email address ${email}`}
      className="hidden shrink-0 cursor-pointer items-center gap-2 rounded border border-border bg-muted/40 px-2.5 py-1.5 font-mono text-xs font-medium tracking-wide transition-colors hover:bg-muted/70 focus-visible:outline-2 focus-visible:outline-primary sm:flex"
    >
      <span className="flex items-center gap-2 text-muted-foreground">
        <GmailIcon className="size-3.5" />
        {email}
      </span>
      {copied ? (
        <Check className="size-3.5 text-emerald-600 dark:text-emerald-400" />
      ) : (
        <Copy className="size-3.5 text-muted-foreground" />
      )}
      <span role="status" className="sr-only">
        {copied ? 'Copied' : ''}
      </span>
    </button>
  )
}
