import '@mosaic/tokens/flutter.css'
import { themeClass } from '@mosaic/tokens'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { CrossLinks } from '../../../components/CrossLinks'
import { SiteBar } from '../../../components/SiteBar'
import { isEnabled, person } from '../../../lib/content'
import { flutterSections } from '../../../lib/flutter'

// Flutter experience: the shared bar, then the profile's own sticky section links with GitHub,
// its primary action (spec: The six experiences).
export default function FlutterLayout({ children }: { children: ReactNode }) {
  const enabled = isEnabled('flutter')
  const github = enabled
    ? person().contactLinks?.find((l) => l.url.includes('github.com'))?.url
    : undefined
  return (
    <div
      className={`${themeClass.flutter} relative min-h-screen bg-bg font-body text-fg antialiased selection:bg-accent selection:text-accent-fg`}
    >
      <SiteBar current="flutter" />
      {enabled && (
        <nav
          aria-label="Flutter"
          className="sticky top-0 z-20 border-b border-line bg-bg/95 backdrop-blur-sm"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
            <div className="min-w-0 overflow-x-auto [scrollbar-width:none]">
              <ul className="flex gap-x-6 text-sm">
                {flutterSections.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      prefetch={false}
                      className="inline-flex h-12 items-center whitespace-nowrap text-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {github && (
              <a href={github} className="btn-secondary min-h-9 shrink-0 px-3.5 text-sm">
                GitHub ↗
              </a>
            )}
          </div>
        </nav>
      )}
      {children}
      <footer className="mx-auto max-w-7xl border-t border-line px-5 py-8 sm:px-8 lg:px-12">
        <CrossLinks current="flutter" className="text-sm text-muted" />
      </footer>
    </div>
  )
}
