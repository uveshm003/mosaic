import type { ListingProfileKey, ResumeVariant } from '@mosaic/content'
import type { Metadata, MetadataRoute, Viewport } from 'next'

/** One standalone site's identity. Everything else comes from the CMS. */
export interface SiteConfig {
  /** The profile whose projects, posts and hero the site shows. */
  key: ListingProfileKey
  /** The resume variant behind its Resume page, Experience and Tech Stack. */
  variant: ResumeVariant
  url: string
  name: string
  /** The letter in the nav's home link. */
  brand: string
  role: string
  description: string
  footer: string
  /** The resume PDF in the app's public folder. */
  resumePdf?: string
  /** The site's other pages, for the menu. */
  pages?: { label: string; href: string }[]
  /** The page with every open-source contribution, if the site has one. */
  openSourcePage?: string
  /** The Spotify Worker; the strip stays out until it's set. */
  spotify: string | null
}

export interface PageMeta {
  /** The page's own title; null for the home page, whose title is the site name. */
  title: string | null
  description?: string | null
  path: string
}

/** Title, description, canonical URL and link-preview tags for one page. */
export function pageMetadata(site: SiteConfig, { title, description, path }: PageMeta): Metadata {
  const fullTitle = title ? `${title} · ${site.name}` : `${site.name} · ${site.role}`
  const desc = description ?? site.description
  const image = { url: '/og.png', width: 1200, height: 630, alt: `${site.name}: ${site.role}` }
  return {
    title: { absolute: fullTitle },
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: site.name,
      url: path,
      title: fullTitle,
      description: desc,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description: desc, images: [image] },
  }
}

/** The root layout's metadata. */
export function rootMetadata(site: SiteConfig): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name} · ${site.role}`, template: `%s · ${site.name}` },
    description: site.description,
    // Proves ownership to Google Search Console; set from a repo variable in the deploy.
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
      verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
    }),
  }
}

export const siteViewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafaf9' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
}

export function robotsFor(site: SiteConfig): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${site.url}/sitemap.xml` }
}

export function sitemapFor(site: SiteConfig, paths: string[]): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${site.url}${path === '/' ? '' : path}` }))
}

/**
 * JSON-LD for a script tag. JSON.stringify leaves `<` as it is, so a CMS value holding
 * `</script>` would end the tag early; `\u003c` reads the same to a parser.
 */
export const jsonLdHtml = (value: unknown): string => JSON.stringify(value).replace(/</g, '\\u003c')
