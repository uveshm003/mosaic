import type { ProfileKey } from '@mosaic/content'
import Link from 'next/link'
import { enabledProfiles, isEnabled, profileHref } from '../lib/content'

// The one footer element every profile shares: quiet links to the other live profiles.
// No prefetch: each profile is its own bundle, so prefetching would load every other
// profile's JavaScript as soon as the footer is on screen (the Phase 2 script budget).
export function CrossLinks({ current, className }: { current: ProfileKey; className?: string }) {
  const links = [
    ...(current !== 'root' && isEnabled('root') ? [{ href: '/', label: 'About' }] : []),
    ...enabledProfiles()
      .filter(({ key }) => key !== current)
      .map(({ key, label }) => ({ href: profileHref[key], label })),
  ]
  if (links.length === 0) return null
  return (
    <nav aria-label="Other profiles" className={className}>
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              prefetch={false}
              className="hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
