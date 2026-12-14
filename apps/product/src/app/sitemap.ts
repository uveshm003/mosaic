import { isEnabled, listingPaths } from '@mosaic/web/content'
import { sitemapFor } from '@mosaic/web/site'
import type { MetadataRoute } from 'next'
import { site } from '../lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isEnabled(site.key)) return []
  return sitemapFor(site, ['/', ...listingPaths(site.key), '/resume'])
}
