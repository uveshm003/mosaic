import { Frame, Hatch, LabCard, Section } from '@mosaic/web'
import { isEnabled } from '@mosaic/web/content'
import {
  BlogsSection,
  ExperienceSection,
  GitHubBlock,
  HomeTop,
  ProjectsSection,
  StackSection,
} from '@mosaic/web/views'
import { FlaskConical } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { experiments, posterOf } from '../lib/lab'
import { pageMetadata } from '../lib/seo'
import { site } from '../lib/site'

export function generateMetadata(): Metadata {
  return pageMetadata({ title: null, path: '/' })
}

export default function Home() {
  if (!isEnabled(site.key)) notFound()
  return (
    <Frame>
      <HomeTop site={site} />
      <StackSection site={site} first />
      <ExperienceSection site={site} />
      <ProjectsSection site={site} />
      <GitHubBlock />

      <Hatch />
      <Section
        id="lab"
        icon={<FlaskConical />}
        title="Flutter Lab"
        caption="Real Flutter apps compiled for the web, a playground and a terminal. Run them right here."
        link={{ href: '/lab', label: 'view all' }}
      >
        <div className="w-full py-2">
          <div className="grid grid-cols-1 border-y-2 border-dashed border-border sm:grid-cols-2">
            {experiments.slice(0, 2).map((e, i) => (
              <LabCard
                key={e.slug}
                href={`/lab/${e.slug}`}
                number={i + 1}
                title={e.title}
                text={e.blurb}
                tags={[e.tag, e.shows[0] ?? ''].filter(Boolean)}
                image={posterOf(e)}
                className={
                  i === 0
                    ? 'border-b-2 border-dashed border-border sm:border-r-2 sm:border-b-0'
                    : ''
                }
              />
            ))}
          </div>
        </div>
      </Section>

      <BlogsSection site={site} />
      <Hatch />
    </Frame>
  )
}
