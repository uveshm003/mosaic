import { ProjectsIndex } from '@mosaic/web/views'
import { pageMetadata } from '../../lib/seo'
import { site } from '../../lib/site'

const caption = 'Things I’ve built for others: apps, dashboards and the backends behind them.'

export const metadata = pageMetadata({ title: 'Projects', description: caption, path: '/projects' })

export default function Projects() {
  return <ProjectsIndex site={site} caption={caption} />
}
