import { ArrowUpRight } from 'lucide-react'
import { GmailIcon, LinkedInIcon } from './brand-icons'

export interface TalkProps {
  title: string
  text?: string | null
  email?: string | null
  /** The subject line the "Email me" link fills in. */
  subject?: string
  linkedin?: string | null
}

const base =
  'group inline-flex items-center gap-2 rounded-md px-3 py-2 text-xs font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

/** "Building something? Let's talk." with the two ways to reach out. */
export function Talk({ title, text, email, subject, linkedin }: TalkProps) {
  return (
    <div className="flex w-full flex-col gap-4 border-t-2 border-dashed border-border px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-0.5">
        <p className="text-sm font-medium">{title}</p>
        {text && <p className="text-xs text-muted-foreground">{text}</p>}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {email && (
          <a
            href={`mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`}
            className={`${base} bg-foreground text-background transition-opacity hover:opacity-90`}
          >
            <GmailIcon className="size-4" />
            Email me
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        )}
        {linkedin && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`${base} border border-border bg-background/80 transition-colors hover:bg-muted/60`}
          >
            <LinkedInIcon className="size-3.5 text-[#0a66c2] dark:text-foreground" />
            DM on LinkedIn
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        )}
      </div>
    </div>
  )
}
