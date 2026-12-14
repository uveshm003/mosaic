import { BlogsIndex } from '@mosaic/web/views'
import { pageMetadata } from '../../lib/seo'
import { site } from '../../lib/site'

const caption =
  'Notes from building Flutter apps: cross-platform architecture, hardware over BLE, offline data and performance.'

export const metadata = pageMetadata({ title: 'Writings', description: caption, path: '/blogs' })

export default function Blogs() {
  return <BlogsIndex site={site} caption={caption} />
}
