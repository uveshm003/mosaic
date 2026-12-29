import type { SiteConfig } from '@mosaic/web/site'

// This site's identity. Everything else comes from the CMS (profile "product", resume variant
// "product-company").
export const site: SiteConfig = {
  key: 'product',
  variant: 'product-company',
  url: 'https://uveshmenpur-product.vercel.app',
  name: 'Uvesh Menpur',
  brand: 'U',
  role: 'Software Engineer, Product',
  description:
    'Uvesh Menpur is a software engineer moving into product management, with 3+ years of building mobile and desktop products.',
  footer: 'Built with Next.js, shipped from Ahmedabad.',
  resumePdf: '/uvesh-menpur-resume.pdf',
  // The Spotify Worker (workers/spotify); the strip stays out until it's set.
  spotify: process.env.NEXT_PUBLIC_SPOTIFY_ENDPOINT || null,
}
