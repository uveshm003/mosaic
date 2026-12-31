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
    'Uvesh Menpur is a Flutter engineer building cross-platform apps for mobile, desktop and web, with native Android experience.',
  footer: 'Built with Next.js, shipped from Ahmedabad.',
  resumePdf: '/uvesh-menpur-resume.pdf',
  pages: [
    { href: '/open-source', label: 'Open source' },
    { href: '/lab', label: 'Lab' },
  ],
  openSourcePage: '/open-source',
  // The Spotify Worker (workers/spotify); the strip stays out until it's set.
  spotify: process.env.NEXT_PUBLIC_SPOTIFY_ENDPOINT || null,
}
