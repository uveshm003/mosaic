import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'

export interface SectionLink {
  href: string
  label: string
}

const linkClass =
  'group flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary'

function HeadLink({ link }: { link: SectionLink }) {
  // A file such as an RSS feed is not a page Next can prefetch.
  const plain = /^https?:/.test(link.href) || /\.[a-z0-9]+$/i.test(link.href.split(/[?#]/)[0] ?? '')
  const external = /^https?:/.test(link.href)
  const inner = (
    <>
      {link.label}
      <ArrowUpRight className="size-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  )
  return plain ? (
    <a
      href={link.href}
      className={linkClass}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {inner}
    </a>
  ) : (
    <Link href={link.href} className={linkClass}>
      {inner}
    </Link>
  )
}

export interface SectionProps {
  id: string
  icon: ReactNode
  title: string
  caption?: string | null
  link?: SectionLink | null
  children: ReactNode
}

/** A home-page section: icon and title, a link on the right, a caption, then the content. */
export function Section({ id, icon, title, caption, link, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="w-full scroll-mt-4 py-2">
      <div className="w-full border-b-2 border-dashed border-border px-2 py-4 md:px-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span aria-hidden className="text-foreground [&>svg]:size-[18px]">
              {icon}
            </span>
            <h2 id={`${id}-title`} className="text-lg font-medium tracking-tight">
              {title}
            </h2>
          </div>
          {link && <HeadLink link={link} />}
        </div>
        {caption && <p className="mt-1 text-xs text-muted-foreground">{caption}</p>}
      </div>
      {children}
    </section>
  )
}

/** The plainer head the projects list uses: title left, "View All" right. */
export function PlainSection({
  id,
  title,
  viewAll,
  children,
}: {
  id: string
  title: string
  viewAll?: string | null
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="w-full scroll-mt-4">
      <div className="flex w-full items-center justify-between border-b-2 border-dashed border-border py-4">
        <h2 id={`${id}-title`} className="px-6 text-lg font-medium">
          {title}
        </h2>
        {viewAll && (
          <Link
            href={viewAll}
            className="px-6 text-[11px] font-medium focus-visible:outline-2 focus-visible:outline-primary"
          >
            View All
          </Link>
        )}
      </div>
      {children}
    </section>
  )
}

/** The closing row under a list: "View All" on the right. */
export function ViewAll({ href, label = 'View All' }: { href: string; label?: string }) {
  return (
    <div className="flex w-full items-center justify-end border-b-2 border-dashed border-border py-4">
      <Link
        href={href}
        className="group flex items-center gap-2 px-6 text-[11px] font-medium focus-visible:outline-2 focus-visible:outline-primary"
      >
        {label}
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </div>
  )
}

/** The head of a sub-page: icon and title, a caption, and an optional action on the right. */
export function PageHead({
  icon,
  title,
  caption,
  action,
}: {
  icon: ReactNode
  title: string
  caption?: string | null
  action?: ReactNode
}) {
  return (
    <div className="rise flex w-full flex-col gap-4 px-6 py-6 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <h1 className="flex items-center gap-2 text-2xl font-medium tracking-tight">
          <span aria-hidden className="[&>svg]:size-5">
            {icon}
          </span>
          {title}
        </h1>
        {caption && (
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted-foreground">{caption}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

/** A small bordered button-link, for actions in a page head. */
export function ActionLink({
  href,
  children,
  icon,
  download,
}: {
  href: string
  children: ReactNode
  icon?: ReactNode
  download?: boolean
}) {
  const external = /^https?:/.test(href)
  // A file such as a Flutter build's index.html is not a page Next can prefetch.
  const file = /\.[a-z0-9]+$/i.test(href.split(/[?#]/)[0] ?? '')
  const className =
    'group inline-flex items-center gap-2 rounded-md border border-border bg-background/80 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-muted/60 focus-visible:outline-2 focus-visible:outline-primary'
  const inner = (
    <>
      {icon}
      {children}
      {!icon && (
        <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  )
  return external || download || file ? (
    <a
      href={href}
      className={className}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(download ? { download: true } : {})}
    >
      {inner}
    </a>
  ) : (
    <Link href={href} className={className}>
      {inner}
    </Link>
  )
}
