import { BlogsIndex } from '@mosaic/web/views'
import { pageMetadata } from '../../lib/seo'
import { site } from '../../lib/site'

const caption = 'Teardowns, proposals and notes on deciding what to build.'

export const metadata = pageMetadata({ title: 'Writings', description: caption, path: '/blogs' })

export default function Blogs() {
  return <BlogsIndex site={site} caption={caption} />
}
