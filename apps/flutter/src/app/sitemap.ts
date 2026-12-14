import { isEnabled, listingPaths } from '@mosaic/web/content'
import { sitemapFor } from '@mosaic/web/site'
import type { MetadataRoute } from 'next'
import { experiments } from '../lib/lab'
import { site } from '../lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isEnabled('flutter')) return []
  const paths = [
    '/',
    ...listingPaths('flutter'),
    '/lab',
    ...experiments.map(({ slug }) => `/lab/${slug}`),
    '/resume',
  ]
  return sitemapFor(site, paths)
}
