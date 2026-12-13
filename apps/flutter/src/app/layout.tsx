import { Analytics } from '@mosaic/ui'
import { Footer, Nav, SkipLink, themeScript } from '@mosaic/web'
import { getSnapshot, isEnabled, me, postsFor } from '@mosaic/web/content'
import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { fontVariables } from '../lib/fonts'
import { site, nav } from '../lib/site'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · ${site.role}`, template: `%s · ${site.name}` },
  description: site.description,
  // Proves ownership to Google Search Console; set from a repo variable in the deploy.
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
  }),
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafaf9' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  // Runs the production guard on every build, before any page reads content.
  const snapshot = getSnapshot()
  const enabled = isEnabled('flutter')
  const person = enabled ? me() : null
  // Blogs joins the nav with the first post.
  const items =
    enabled && postsFor('flutter').length > 0 ? nav : nav.filter((i) => i.href !== '/blogs')
  return (
    // The theme script sets a class on <html> before React hydrates.
    <html lang="en" className={fontVariables} suppressHydrationWarning>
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
