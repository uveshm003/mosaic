import { ProjectsIndex } from '@mosaic/web/views'
import { pageMetadata } from '../../lib/seo'
import { site } from '../../lib/site'

const caption =
  'Backends, APIs and the apps on top of them, from open-source tools to the admin behind this site.'

export const metadata = pageMetadata({ title: 'Projects', description: caption, path: '/projects' })

export default function Projects() {
  return <ProjectsIndex site={site} caption={caption} />
}
