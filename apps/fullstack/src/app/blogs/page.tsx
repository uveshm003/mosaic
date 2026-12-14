import { BlogsIndex } from '@mosaic/web/views'
import { pageMetadata } from '../../lib/seo'
import { site } from '../../lib/site'

const caption = 'Notes on backends, APIs and the apps on top of them.'

export const metadata = pageMetadata({ title: 'Writings', description: caption, path: '/blogs' })

export default function Blogs() {
  return <BlogsIndex site={site} caption={caption} />
}
