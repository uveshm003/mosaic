import type { NavItem } from '@mosaic/web'
import type { SiteConfig } from '@mosaic/web/site'

// This site's identity. Everything else comes from the CMS (profile "fullstack", resume
// variant "fullstack").
export const site: SiteConfig = {
  key: 'fullstack',
  variant: 'fullstack',
  url: 'https://uveshmenpur-fullstack.vercel.app',
  name: 'Uvesh Menpur',
  brand: 'U',
  role: 'Full-stack Engineer',
  description:
    'Uvesh Menpur builds backends and APIs in Java and Node, and the web and mobile apps on top of them.',
  footer: 'Built with Next.js, shipped from Ahmedabad.',
  // The Spotify Worker (workers/spotify); the strip stays out until it's set.
  spotify: process.env.NEXT_PUBLIC_SPOTIFY_ENDPOINT || null,
}

export const nav: NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/blogs', label: 'Blogs' },
  { href: '/projects', label: 'Projects' },
  { href: '/resume', label: 'Resume' },
]
