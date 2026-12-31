import { isEnabled } from '@mosaic/web/content'
import { sitemapFor } from '@mosaic/web/site'
import type { MetadataRoute } from 'next'
import { demos } from '../lib/lab'
import { site } from '../lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isEnabled('flutter')) return []
  const paths = ['/', '/open-source', '/lab', ...demos.map(({ slug }) => `/lab/${slug}`)]
  return sitemapFor(site, paths)
}
