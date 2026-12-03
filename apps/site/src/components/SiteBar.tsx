import type { ProfileKey } from '@mosaic/content'
import Link from 'next/link'
import {
  brandHref,
  brandIsLive,
  enabledProfiles,
  isEnabled,
  person,
  profileHref,
} from '../lib/content'

// The one bar every portfolio shares (2026-12-03): the name back to the hub, and every live
// portfolio with the current one marked. Each portfolio's own section links sit below it.
// No prefetch, for the same reason as CrossLinks: each profile is its own bundle.
export function SiteBar({ current }: { current: ProfileKey }) {
  // A disabled profile (and every profile in a build without content) shows a placeholder.
  if (!isEnabled(current)) return null
  const name = (person().name ?? '').trim()
  const links: { key: string; href: string; label: string; external?: boolean }[] = [
    ...enabledProfiles().map(({ key, label }) => ({ key, href: profileHref[key], label })),
    ...(brandIsLive()
      ? [{ key: 'brand', href: brandHref, label: 'Brand & Marketing', external: true }]
      : []),
  ]
  const item =
    'inline-flex h-11 items-center border-b-2 whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent'

  return (
    <nav aria-label="Site" className="relative z-30 border-b border-line bg-bg">
      <div className="mx-auto flex max-w-7xl items-center gap-x-8 px-5 sm:px-8 lg:px-12">
        {isEnabled('root') ? (
          <Link
            href="/"
            prefetch={false}
            aria-current={current === 'root' ? 'page' : undefined}
            className={`${item} shrink-0 border-transparent font-display font-bold tracking-[-0.01em]`}
          >
            {name}
          </Link>
        ) : (
          <span className="shrink-0 font-display font-bold tracking-[-0.01em]">{name}</span>
        )}
        <div className="min-w-0 overflow-x-auto [scrollbar-width:none]">
          <ul aria-label="Portfolios" className="flex gap-x-5 text-sm">
            {links.map((link) => {
              const on = link.key === current
              const cls = `${item} ${on ? 'border-accent text-fg' : 'border-transparent text-muted hover:text-fg'}`
              return (
                <li key={link.key}>
                  {link.external ? (
                    <a href={link.href} className={cls}>
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      prefetch={false}
                      aria-current={on ? 'page' : undefined}
                      className={cls}
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </nav>
  )
}
