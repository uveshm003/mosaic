import { isEnabled, postsFor, projectsFor } from '@mosaic/web/content'
import type { MetadataRoute } from 'next'
import { experiments } from '../lib/lab'
import { site } from '../lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isEnabled('flutter')) return []
  const posts = postsFor('flutter')
  const paths = [
    '/',
    '/projects',
    ...projectsFor('flutter').map(({ slug }) => `/projects/${slug}`),
    ...(posts.length > 0 ? ['/blogs', ...posts.map(({ slug }) => `/blogs/${slug}`)] : []),
    '/lab',
    ...experiments.map(({ slug }) => `/lab/${slug}`),
    '/resume',
  ]
  return paths.map((path) => ({ url: `${site.url}${path === '/' ? '' : path}` }))
}
