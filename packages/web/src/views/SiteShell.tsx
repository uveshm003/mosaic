import { Analytics } from '@mosaic/ui'
import type { ReactNode } from 'react'
import { Footer } from '../components/Footer'
import { SkipLink } from '../components/Frame'
import { Nav, type NavItem } from '../components/Nav'
import { getSnapshot, isEnabled, me, postsFor, projectsFor } from '../content'
import type { SiteConfig } from '../site'
import { themeScript } from '../theme'

/** The document around every page: theme, nav, footer and analytics. */
export function SiteShell({
  site,
  nav,
  fontClass,
  children,
}: {
  site: SiteConfig
  nav: NavItem[]
  /** The next/font variables, which only an app can load. */
  fontClass: string
  children: ReactNode
}) {
  // Runs the production guard on every build, before any page reads content.
  const snapshot = getSnapshot()
  const enabled = isEnabled(site.key)
  const person = enabled ? me() : null
  // Blogs and Projects join the nav with their first entry.
  const hidden = new Set([
    ...(enabled && postsFor(site.key).length > 0 ? [] : ['/blogs']),
    ...(enabled && projectsFor(site.key).length > 0 ? [] : ['/projects']),
  ])
  const items = nav.filter((i) => !hidden.has(i.href))
  return (
    // The theme script sets a class on <html> before React hydrates.
    <html lang="en" className={fontClass} suppressHydrationWarning>
      {/* The root layout's own <head>; the rule only knows layouts under app/. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SkipLink />
        <Nav brand={site.brand} items={items} />
        {children}
        <Footer
          name={person?.name || site.name}
          tagline={site.footer}
          github={person?.github ?? null}
          linkedin={person?.linkedin ?? null}
          email={person?.email ?? null}
          url={site.url}
        />
        <Analytics token={snapshot?.globals.siteSettings.analyticsToken} />
      </body>
    </html>
  )
}
