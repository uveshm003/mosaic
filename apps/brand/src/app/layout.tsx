import { Analytics } from '@mosaic/ui'
import { Footer, Nav, SkipLink, themeScript } from '@mosaic/web'
import { getSnapshot as kitSnapshot, me } from '@mosaic/web/content'
import { siteViewport } from '@mosaic/web/site'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { brandName, brandPosts, typeLabel, typeSlug, typesWithPosts } from '../lib/content'
import { fontVariables } from '../lib/fonts'
import { getSnapshot } from '../lib/snapshot'
import { BRAND_URL, tagline } from '../lib/site'
import './globals.css'

export function generateMetadata(): Metadata {
  const name = brandName()
  return {
    metadataBase: new URL(`${BRAND_URL}/`),
    title: { default: name, template: `%s · ${name}` },
    description: tagline,
    alternates: { types: { 'application/rss+xml': `${BRAND_URL}/rss.xml` } },
    openGraph: {
      siteName: name,
      images: [{ url: '/og.png', width: 1200, height: 630, alt: `${name}: ${tagline}` }],
    },
    // Stays noindex until the brand-name checkpoint.
    robots: { index: false, follow: false },
  }
}

export const viewport = siteViewport

export default function RootLayout({ children }: { children: ReactNode }) {
  const snapshot = getSnapshot()
  const name = brandName()
  // The person behind the brand, for the footer's links.
  const person = kitSnapshot() ? me() : null
  // Home, then up to four formats that have posts.
  const items = [
    { href: '/', label: 'Home' },
    ...typesWithPosts(brandPosts())
      .slice(0, 4)
      .map((t) => ({ href: `/${typeSlug[t]}`, label: typeLabel[t] })),
  ]
  return (
    // The theme script sets a class on <html> before React hydrates.
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SkipLink />
        <Nav brand={name.charAt(0)} items={items} />
        {children}
        <Footer
          name={name}
          tagline={tagline}
          github={person?.github ?? null}
          linkedin={person?.linkedin ?? null}
          email={person?.email ?? null}
          url={BRAND_URL}
        />
        <Analytics token={snapshot?.globals.siteSettings.analyticsToken} />
      </body>
    </html>
  )
}
