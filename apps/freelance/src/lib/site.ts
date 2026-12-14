import type { NavItem } from '@mosaic/web'
import type { SiteConfig } from '@mosaic/web/site'

// This site's identity. Everything else comes from the CMS (profile "freelance", resume
// variant "broad" for the Tech Stack).
export const site: SiteConfig = {
  key: 'freelance',
  variant: 'broad',
  url: 'https://uveshmenpur-freelance.vercel.app',
  name: 'Uvesh Menpur',
  brand: 'U',
  role: 'Freelance App Developer',
  description:
    'Uvesh Menpur builds mobile apps, web apps and backends end to end, for founders and small teams.',
  footer: 'Built with Next.js, shipped from Ahmedabad.',
  // The Spotify Worker (workers/spotify); the strip stays out until it's set.
  spotify: process.env.NEXT_PUBLIC_SPOTIFY_ENDPOINT || null,
}

export const nav: NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/blogs', label: 'Blogs' },
  { href: '/projects', label: 'Projects' },
  { href: '/#contact', label: 'Contact' },
]
