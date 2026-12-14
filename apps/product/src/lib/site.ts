import type { NavItem } from '@mosaic/web'
import type { SiteConfig } from '@mosaic/web/site'

// This site's identity. Everything else comes from the CMS (profile "product", resume variant
// "product-company").
export const site: SiteConfig = {
  key: 'product',
  variant: 'product-company',
  url: 'https://uveshmenpur-product.vercel.app',
  name: 'Uvesh Menpur',
  brand: 'U',
  role: 'Product Engineer',
  description:
    'Uvesh Menpur takes products from proof of concept to release: the product calls, and the engineering to ship them.',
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
