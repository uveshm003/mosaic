import type { Metadata } from 'next'
import { site } from './site'

const image = { url: '/og.png', width: 1200, height: 630, alt: `${site.name}: ${site.role}` }

/** Title, description, canonical URL and link-preview tags for one page. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  /** The page's own title; null for the home page, whose title is the site name. */
  title: string | null
  description?: string | null
  path: string
}): Metadata {
  const fullTitle = title ? `${title} · ${site.name}` : `${site.name} · ${site.role}`
  const desc = description ?? site.description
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
