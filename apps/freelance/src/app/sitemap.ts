import { isEnabled, postsFor, projectsFor } from '@mosaic/web/content'
import { sitemapFor } from '@mosaic/web/site'
import type { MetadataRoute } from 'next'
import { site } from '../lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isEnabled(site.key)) return []
  const posts = postsFor(site.key)
  const projects = projectsFor(site.key)
  return sitemapFor(site, [
    '/',
    ...(projects.length > 0
      ? ['/projects', ...projects.map(({ slug }) => `/projects/${slug}`)]
      : []),
    ...(posts.length > 0 ? ['/blogs', ...posts.map(({ slug }) => `/blogs/${slug}`)] : []),
  ])
}
