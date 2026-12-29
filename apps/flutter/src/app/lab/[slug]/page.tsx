import { ActionLink, expLabel, Frame, Hatch, Pulse, Rule } from '@mosaic/web'
import { isEnabled, me, paragraphs, projectsFor, roles, skillGroups } from '@mosaic/web/content'
import { ExternalLink } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getSnapshot } from '@mosaic/web/content'
import { DemoRunner } from '../../../components/DemoRunner'
import { Playground } from '../../../components/Playground'
import { Terminal } from '../../../components/Terminal'
import { demoSrc, experiments } from '../../../lib/lab'
import { pageMetadata } from '../../../lib/seo'
import { site } from '../../../lib/site'

interface Props {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return experiments.map(({ slug }) => ({ slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const e = experiments.find((x) => x.slug === slug)
  if (!e || !isEnabled('flutter')) return {}
  return pageMetadata({ title: `${e.title} · Lab`, description: e.blurb, path: `/lab/${slug}` })
}

export default async function Experiment({ params }: Props) {
  if (!isEnabled('flutter')) notFound()
  const { slug } = await params
  const index = experiments.findIndex((x) => x.slug === slug)
  const e = experiments[index]
  if (!e) notFound()

  let body
  if (e.kind === 'demo') {
    body = <DemoRunner title={e.title} src={demoSrc(e.slug)} poster={`/posters/${e.slug}.webp`} />
  } else if (e.kind === 'playground') {
    body = <Playground />
  } else {
    const person = me()
    const about = getSnapshot()?.globals.person.about
    body = (
      <Terminal
        data={{
          name: person.name,
          headline: site.role,
          location: person.location ?? '',
          about: paragraphs(about),
          projects: projectsFor('flutter')
            .filter((p) => p.kind !== 'open-source')
            .map((p) => ({
              title: p.title,
              href: `/#${p.slug}`,
            })),
          skills: skillGroups('flutter').flatMap((g) => g.items.map((s) => s.name)),
          experience: roles('flutter').map((r) => `${r.title} @ ${r.employer}`),
          links: [
            ...(person.email ? [{ label: 'Email', url: `mailto:${person.email}` }] : []),
            ...(person.linkedin ? [{ label: 'LinkedIn', url: person.linkedin }] : []),
            ...(person.github ? [{ label: 'GitHub', url: person.github }] : []),
          ],
        }}
      />
    )
  }

  return (
    <Frame>
      <div className="rise px-6 pt-10 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            <Pulse />
            Lab experiment / {expLabel(index + 1).split(' / ')[1]}
          </p>
          <span className="rounded-full border border-border px-2.5 py-1 text-xs text-foreground/80">
            {e.kind === 'demo' ? 'Flutter web build' : 'React, in the browser'}
          </span>
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{e.title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{e.blurb}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {e.shows.map((s) => (
            <li
              key={s}
              className="rounded-full border border-border bg-muted/50 px-2 py-0.5 font-mono text-[11px] text-foreground/75"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>
      {e.kind === 'demo' && (
        <>
          <Rule />
          <div className="flex items-center justify-end px-6 py-3">
            <ActionLink href={demoSrc(e.slug)} icon={<ExternalLink className="size-3.5" />}>
              Open full screen
            </ActionLink>
          </div>
        </>
      )}
      <Rule />
      <div className="bg-muted/30 px-4 py-8 sm:px-6">{body}</div>
      <Hatch />
    </Frame>
  )
}
