import { ProjectsIndex } from '@mosaic/web/views'
import { pageMetadata } from '../../lib/seo'
import { site } from '../../lib/site'

const caption = 'Products I worked on: the problem, the calls I made, and what changed.'

export const metadata = pageMetadata({ title: 'Projects', description: caption, path: '/projects' })

export default function Projects() {
  return <ProjectsIndex site={site} caption={caption} />
}
