import type { NavItem } from '@mosaic/web'
import type { SiteConfig } from '@mosaic/web/site'

// This site's identity. Everything else comes from the CMS (profile "flutter", resume
// variant "flutter").
export const site: SiteConfig = {
  key: 'flutter',
  variant: 'flutter',
  url: 'https://uveshmenpur-flutter.vercel.app',
  name: 'Uvesh Menpur',
  brand: 'U',
  role: 'Flutter & Android Engineer',
  description:
    'Uvesh Menpur builds Flutter apps for Android, iOS, Windows and macOS, with native Android in Kotlin and Jetpack Compose.',
  footer: 'Built with Next.js, shipped from Ahmedabad.',
  // The Spotify Worker (workers/spotify); the strip stays out until it's set.
  spotify: process.env.NEXT_PUBLIC_SPOTIFY_ENDPOINT || null,
}

export const nav: NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/blogs', label: 'Blogs' },
  { href: '/projects', label: 'Projects' },
  { href: '/lab', label: 'Lab' },
  { href: '/resume', label: 'Resume' },
]
