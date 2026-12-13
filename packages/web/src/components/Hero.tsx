import { Briefcase, Code2, Compass, MapPin, Smartphone, Sparkles } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '../cn'

export interface Badge {
  label: string
  /** `live` is the green "open to roles" pill with a pulsing dot. */
  tone: 'live' | 'plain'
  icon?: keyof typeof badgeIcons | null
}

export const badgeIcons = {
  briefcase: Briefcase,
  code: Code2,
  compass: Compass,
  pin: MapPin,
  phone: Smartphone,
  sparkles: Sparkles,
}

export function Pulse() {
  return (
    <span className="relative flex size-1.5" aria-hidden>
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
      <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
    </span>
  )
}

export function BadgeRow({ badges }: { badges: Badge[] }) {
  if (badges.length === 0) return null
  return (
    <ul className="flex flex-wrap items-center gap-2 pt-5">
      {badges.map((badge) => {
        const Icon = badge.icon ? badgeIcons[badge.icon] : null
        return (
          <li
            key={badge.label}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium',
              badge.tone === 'live'
                ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-700 dark:text-emerald-400'
                : 'border-border bg-background/80 text-foreground',
            )}
          >
            {badge.tone === 'live' ? <Pulse /> : Icon && <Icon className="size-3" aria-hidden />}
            {badge.label}
          </li>
        )
      })}
    </ul>
  )
}

export interface HeroProps {
  status?: string | null
  headline: string
  children?: ReactNode
  badges?: Badge[]
}

/** The status line, the big headline, a short paragraph and the badges. */
export function Hero({ status, headline, children, badges = [] }: HeroProps) {
  return (
    <div className="px-6 py-10">
      <div className="space-y-3">
        {status && (
          <p className="inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
            <Pulse />
            {status}
          </p>
        )}
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {headline}
        </h2>
        {children && (
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">{children}</p>
        )}
      </div>
      <BadgeRow badges={badges} />
    </div>
  )
}

/** A link inside hero text: underlined, with a small arrow. */
export function HeroLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
    >
      {children} ↗
    </a>
  )
}
