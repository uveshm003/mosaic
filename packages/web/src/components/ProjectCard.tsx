import { AppWindow, ArrowUpRight, FileText, Globe, Play, Store } from 'lucide-react'
import Link from 'next/link'
import { cn } from '../cn'
import { GitHubIcon } from './brand-icons'
import { Ribbon, type RibbonTone } from './Ribbon'

export interface CardLink {
  label: string
  href: string
  kind: 'live' | 'repo' | 'store' | 'video' | 'page'
}

export interface ProjectCardProps {
  href: string
  title: string
  summary?: string | null
  image?: string | null
  /** Shown on the stand-in screenshot when there's no image. */
  kicker?: string | null
  tech?: string[]
  ribbon?: { label: string; tone: RibbonTone } | null
  links?: CardLink[]
  index: number
  className?: string
  /** The title's heading level: 3 under a section heading, 2 on a page of only these cards. */
  level?: 2 | 3 | undefined
}

const gradients = [
  'from-amber-300 to-amber-600',
  'from-red-300 to-red-600',
  'from-cyan-400 to-blue-600',
  'from-rose-400 to-orange-400',
  'from-emerald-300 to-teal-600',
  'from-violet-400 to-indigo-600',
  'from-sky-300 to-indigo-500',
  'from-lime-300 to-emerald-600',
]

export const gradientFor = (index: number) => gradients[index % gradients.length] ?? gradients[0]

const linkIcons = { live: Globe, store: Store, video: Play, page: FileText } as const

function LinkIcon({ kind }: { kind: CardLink['kind'] }) {
  if (kind === 'repo') return <GitHubIcon className="size-4" />
  const Icon = linkIcons[kind]
  return <Icon className="size-4" strokeWidth={1.75} />
}

/** A white "window" with the project's name, standing in for a screenshot. */
export function StandIn({
  title,
  kicker,
  tech = [],
  summary,
  large = false,
}: {
  title: string
  kicker?: string | null
  tech?: string[]
  /** Shown only at the large size, where a bare title would leave the window empty. */
  summary?: string | null
  /** A case study's full-width image rather than a card's. */
  large?: boolean
}) {
  return (
    <div
      className={cn(
        'absolute right-0 bottom-0 flex h-4/5 w-[90%] flex-col overflow-hidden rounded-tl-2xl border-4 border-white bg-white text-neutral-900',
        large ? 'gap-3 p-5 sm:gap-4 sm:p-10' : 'gap-2 p-4 sm:p-5',
      )}
    >
      <div className="flex items-center gap-1.5 text-neutral-500">
        <AppWindow className={large ? 'size-4' : 'size-3.5'} strokeWidth={1.75} aria-hidden />
        <span
          className={cn(
            'truncate font-mono tracking-wide uppercase',
            large ? 'text-[10px] sm:text-xs' : 'text-[10px]',
          )}
        >
          {kicker}
        </span>
      </div>
      <p
        className={cn(
          'line-clamp-2 leading-tight font-semibold tracking-tight',
          large ? 'text-2xl sm:text-5xl' : 'text-xl sm:text-2xl',
        )}
      >
        {title}
      </p>
      {large && summary && (
        <p className="line-clamp-3 hidden max-w-xl text-base leading-relaxed text-neutral-600 sm:block">
          {summary}
        </p>
      )}
      <ul className="mt-auto flex flex-wrap gap-1">
        {tech.slice(0, large ? 6 : 4).map((t) => (
          <li
            key={t}
            className={cn(
              'rounded border border-neutral-200 font-mono text-neutral-600',
              large ? 'px-2 py-0.5 text-[10px] sm:text-xs' : 'px-1.5 py-0.5 text-[9px]',
            )}
          >
            {t}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Shot({
  title,
  image,
  kicker,
  tech,
  index,
  className,
  summary,
  large = false,
}: {
  title: string
  image?: string | null
  kicker?: string | null
  tech?: string[]
  index: number
  className?: string
  summary?: string | null
  large?: boolean
}) {
  return (
    <div
      className={cn(
        'relative aspect-video w-full overflow-hidden bg-gradient-to-br',
        gradientFor(index),
        className,
      )}
    >
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute right-0 bottom-0 aspect-video h-4/5 w-[90%] rounded-tl-2xl border-4 border-white object-cover object-top"
        />
      ) : (
        <StandIn
          title={title}
          kicker={kicker ?? null}
          tech={tech ?? []}
          summary={summary ?? null}
          large={large}
        />
      )}
    </div>
  )
}

const rowLink =
  'group/link relative z-20 flex items-center justify-between gap-2 px-4 py-3 text-sm text-foreground/80 transition-colors hover:bg-muted/50 hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary'

/** One project: ribbon, screenshot, its links, then the title and summary. */
export function ProjectCard({
  href,
  title,
  summary,
  image,
  kicker,
  tech,
  ribbon,
  links = [],
  index,
  className,
  level = 3,
}: ProjectCardProps) {
  const Heading = level === 2 ? 'h2' : 'h3'
  const shown = links.slice(0, 2)
  return (
    <article className={cn('group relative w-full', className)}>
      {ribbon && <Ribbon label={ribbon.label} tone={ribbon.tone} />}
      <div className="w-full divide-y-2 divide-dashed divide-border">
        <div className="w-full p-4">
          <Shot
            title={title}
            image={image ?? null}
            kicker={kicker ?? null}
            tech={tech ?? []}
            index={index}
          />
        </div>
        {shown.length > 0 && (
          <div
            className={cn(
              'grid w-full divide-x-2 divide-dashed divide-border border-y-2 border-dashed border-border py-1',
              shown.length === 2 ? 'grid-cols-2' : 'grid-cols-1',
            )}
          >
            {shown.map((link) => {
              const internal = link.href.startsWith('/')
              const content = (
                <>
                  <span className="flex items-center gap-2">
                    <LinkIcon kind={link.kind} />
                    {link.label}
                  </span>
                  <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                </>
              )
              return internal ? (
                <Link key={link.href} href={link.href} className={rowLink}>
                  {content}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={rowLink}
                >
                  {content}
                </a>
              )
            })}
          </div>
        )}
        <div className="w-full space-y-2.5 p-4">
          <Heading className="mb-2.5 truncate text-sm font-medium">
            <Link
              href={href}
              className="after:absolute after:inset-0 after:z-0 focus-visible:outline-2 focus-visible:outline-primary"
            >
              {title}
            </Link>
          </Heading>
          {ribbon && <p className="sr-only">Status: {ribbon.label}.</p>}
          <p className="line-clamp-3 min-h-[3.75rem] text-sm text-muted-foreground">{summary}</p>
        </div>
      </div>
    </article>
  )
}
