'use client'

import { useContactForm } from '@mosaic/web'

const timelines = ['As soon as possible', 'In the next month', 'In 1–3 months', 'Just exploring']

const field =
  'mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm transition-colors focus:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

// The enquiry: who, what kind of project, when, and a message. Turnstile loads on first focus.
export function ContactForm({
  endpoint,
  siteKey,
  projectTypes,
}: {
  endpoint: string
  siteKey: string
  projectTypes: string[]
}) {
  const { status, submit, loadTurnstile, widget } = useContactForm({
    endpoint,
    siteKey,
    profile: 'freelance',
  })

  if (status.kind === 'sent') {
    return (
      <p
        role="status"
        className="rounded-md border border-emerald-600/40 bg-emerald-500/10 p-5 text-sm"
      >
        Thanks! It’s on its way. I’ll read it properly and reply by email.
      </p>
    )
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        void submit(event.currentTarget)
      }}
      onFocus={loadTurnstile}
      className="grid gap-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">
          Your name
          <input name="name" required maxLength={100} autoComplete="name" className={field} />
        </label>
        <label className="text-sm font-medium">
          Email
          <input
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            className={field}
          />
        </label>
        <label className="text-sm font-medium">
          What do you need?
          <select name="projectType" defaultValue="" className={field}>
            <option value="">Not sure yet</option>
            {projectTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium">
          When?
          <select name="timeline" defaultValue="" className={field}>
            <option value="">No fixed date</option>
            {timelines.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="text-sm font-medium">
        Tell me about it
        <textarea
          name="message"
          required
          maxLength={2000}
          rows={5}
          placeholder="What are you building, who is it for, and what does done look like?"
          className={`${field} resize-y`}
        />
      </label>
      {/* Honeypot: hidden from people and screen readers. */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div ref={widget} className="min-h-[65px]" />
      {status.kind === 'error' && (
        <p role="alert" className="text-sm text-red-700 dark:text-red-400">
          {status.message}
        </p>
      )}
      <button
        type="submit"
        disabled={status.kind === 'sending'}
        className="inline-flex items-center gap-2 justify-self-start rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60"
      >
        {status.kind === 'sending' ? 'Sending…' : 'Start the conversation'}
      </button>
    </form>
  )
}
