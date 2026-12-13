import { ArrowUpRight, Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './brand-icons'

export interface FooterProps {
  name: string
  tagline: string
  github?: string | null
  linkedin?: string | null
  email?: string | null
  /** The site's own address, shown bottom right. */
  url: string
}

const iconLink =
  'flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary'

export function Footer({ name, tagline, github, linkedin, email, url }: FooterProps) {
  const host = url.replace(/^https?:\/\//, '').replace(/\/$/, '')
  return (
    <footer className="mx-auto w-full max-w-4xl border-x-2 border-dashed border-border bg-background">
      <div className="flex w-full flex-col items-start justify-between gap-4 p-4 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium">{name}</p>
          <p className="text-xs text-muted-foreground">{tagline}</p>
        </div>
        <div className="flex items-center gap-1">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={iconLink}
            >
              <GitHubIcon className="size-4" />
            </a>
          )}
          {linkedin && (
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={iconLink}
            >
              <LinkedInIcon className="size-4" />
            </a>
          )}
          {email && (
            <a href={`mailto:${email}`} aria-label="Email" className={iconLink}>
              <Mail className="size-4" strokeWidth={1.75} />
            </a>
          )}
        </div>
      </div>
      <div className="flex w-full items-center justify-between gap-4 border-t-2 border-dashed border-border px-4 py-3">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {name}. All rights reserved.
        </p>
        <a
          href={url}
          className="group flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
        >
          {host}
          <ArrowUpRight className="size-3" />
        </a>
      </div>
    </footer>
  )
}
