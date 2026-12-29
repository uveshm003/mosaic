import { Frame, Hatch, LabCard, PageHead } from '@mosaic/web'
import { isEnabled } from '@mosaic/web/content'
import { FlaskConical } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ExperimentPreview } from '../../components/Previews'
import { experiments, posterOf } from '../../lib/lab'
import { pageMetadata } from '../../lib/seo'

const caption =
  'Real Flutter apps compiled for the web, Flutter’s starter app to play with, and a terminal that answers questions about my work.'

export function generateMetadata(): Metadata {
  return pageMetadata({ title: 'Flutter Lab', description: caption, path: '/lab' })
}

export default function Lab() {
  if (!isEnabled('flutter')) notFound()
  return (
    <Frame>
      <PageHead icon={<FlaskConical />} title="Flutter Lab" caption={caption} />
      <Hatch />
      <div className="grid w-full grid-cols-1 border-t border-border sm:grid-cols-2">
        {experiments.map((e, i) => (
          <LabCard
            level={2}
            key={e.slug}
            href={`/lab/${e.slug}`}
            number={i + 1}
            title={e.title}
            text={e.blurb}
            tags={[e.tag, `${String(e.shows.length)} parts`]}
            image={posterOf(e)}
            preview={<ExperimentPreview kind={e.kind} />}
            className={`border-b border-border ${i % 2 === 0 ? 'sm:border-r' : ''}`}
          />
        ))}
      </div>
      <Hatch />
    </Frame>
  )
}
