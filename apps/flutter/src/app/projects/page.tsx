import { cellClass, Frame, Hatch, PageHead, ProjectCard } from '@mosaic/web'
import { cardLinks, isEnabled, projectsFor, ribbonFor } from '@mosaic/web/content'
import { FolderCode } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { pageMetadata } from '../../lib/seo'

const caption =
  'Apps I’ve built and shipped: Flutter across mobile and desktop, native Android, and the backends behind them.'

export function generateMetadata(): Metadata {
  return pageMetadata({ title: 'Projects', description: caption, path: '/projects' })
}

export default function Projects() {
  if (!isEnabled('flutter')) notFound()
  const work = projectsFor('flutter')
  return (
    <Frame>
      <PageHead icon={<FolderCode />} title="Projects" caption={caption} />
      <Hatch />
      <div className="grid w-full grid-cols-1 md:grid-cols-2">
        {work.map((project, i) => (
          <ProjectCard
            level={2}
            key={project.slug}
            index={i}
            href={`/projects/${project.slug}`}
            title={project.title}
            summary={project.summary}
            image={project.images[0] ?? null}
            kicker={project.employer ?? project.platforms.join(' · ')}
            tech={project.tech}
            ribbon={ribbonFor(project)}
            links={cardLinks(project, `/projects/${project.slug}`)}
            className={cellClass(i)}
          />
        ))}
      </div>
      <Hatch />
    </Frame>
  )
}
