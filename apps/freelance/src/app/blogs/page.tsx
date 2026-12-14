import { BlogsIndex } from '@mosaic/web/views'
import { pageMetadata } from '../../lib/seo'
import { site } from '../../lib/site'

const caption = 'Notes on building apps for clients, and what I learn along the way.'

export const metadata = pageMetadata({ title: 'Writings', description: caption, path: '/blogs' })

export default function Blogs() {
  return <BlogsIndex site={site} caption={caption} />
}
