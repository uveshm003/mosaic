import { Frame, Hatch, Section } from '@mosaic/web'
import { isEnabled } from '@mosaic/web/content'
import {
  BlogsSection,
  ExperienceSection,
  GitHubBlock,
  HomeTop,
  ProjectsSection,
  StackSection,
} from '@mosaic/web/views'
import { Columns2, Route, Scale } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BeforeAfter } from '../components/BeforeAfter'
import { DecisionLog } from '../components/DecisionLog'
import { JourneyMap } from '../components/JourneyMap'
import { pageMetadata } from '../lib/seo'
import { site } from '../lib/site'
import { canvasSources, topDecisions } from '../lib/work'

export function generateMetadata(): Metadata {
  return pageMetadata({ title: null, path: '/' })
}

export default function Home() {
  if (!isEnabled(site.key)) notFound()
  const sources = canvasSources()
  const journey = sources.find((s) => s.canvas.journey.length > 0)
  // A different piece of work for the comparison when there is one.
  const comparison =
    sources.find((s) => s.canvas.comparison && s !== journey) ??
    sources.find((s) => s.canvas.comparison)
  const decisions = topDecisions()

  return (
    <Frame>
      <HomeTop site={site} />
      <StackSection site={site} first caption="What I bring to a product team. Pick an area." />
      <ExperienceSection site={site} />
      <ProjectsSection site={site} title="Case Studies" />

      {journey && (
        <>
          <Hatch />
          <Section
            id="journey"
            icon={<Route />}
            title="Start from the journey"
            caption={`From ${journey.title}. Scrub through what people do, where it hurts, and the fix.`}
            link={{ href: journey.href, label: 'case study' }}
          >
            <div className="w-full px-4 py-4 sm:px-6">
              <JourneyMap journey={journey.canvas.journey} />
            </div>
          </Section>
        </>
      )}

      {decisions.length > 0 && (
        <>
          <Hatch />
          <Section
            id="decisions"
            icon={<Scale />}
            title="The calls that mattered"
            caption="What was on the table, what I chose, and why."
            link={null}
          >
            <div className="w-full border-t-2 border-dashed border-border">
              <DecisionLog decisions={decisions} />
            </div>
          </Section>
        </>
      )}

      {comparison?.canvas.comparison && (
        <>
          <Hatch />
          <Section
            id="compare"
            icon={<Columns2 />}
            title="Before and after"
            caption={`From ${comparison.title}. Drag to compare.`}
            link={{ href: comparison.href, label: 'case study' }}
          >
            <div className="w-full px-4 py-4 sm:px-6">
              <BeforeAfter comparison={comparison.canvas.comparison} />
            </div>
          </Section>
        </>
      )}

      <GitHubBlock />
      <BlogsSection
        site={site}
        caption="Teardowns, proposals and notes on deciding what to build."
      />
      <Hatch />
    </Frame>
  )
}
