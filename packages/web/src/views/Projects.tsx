import { RichText } from '@mosaic/ui'
import type { ReactNode } from 'react'
import { ArrowLeft, ArrowRight, FolderCode } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { GitHubIcon } from '../components/brand-icons'
import { Frame, Hatch, Rule } from '../components/Frame'
import { cellClass } from '../components/grid'
import { ProjectCard, Shot } from '../components/ProjectCard'
import { FactCells } from '../components/ResumeDocument'
import { Ribbon } from '../components/Ribbon'
import { ActionLink, PageHead } from '../components/Section'
import {
  cardLinks,
  formatPeriod,
  isEnabled,
  kindLabel,
  platformLabel,
  projectFor,
  projectsFor,
  ribbonFor,
  techColor,
  type ProjectView,
} from '../content'
import { pageMetadata, type SiteConfig } from '../site'

/** The line under a card's title: the employer, else the platforms. */
export const projectKicker = (project: ProjectView) =>
  project.employer ?? project.platforms.map((p) => platformLabel[p] ?? p).join(' · ')

/** The site's projects as cards, two across. */
export function ProjectGrid({
  projects,
  level,
  basePath = '/projects',
}: {
  projects: ProjectView[]
  level?: 2 | 3 | undefined
  basePath?: string
}) {
  return (
    <div className="grid w-full grid-cols-1 md:grid-cols-2">
      {projects.map((project, i) => (
        <ProjectCard
          level={level}
          key={project.slug}
          index={i}
          href={`${basePath}/${project.slug}`}
          title={project.title}
          summary={project.summary}
          image={project.images[0] ?? null}
          kicker={projectKicker(project)}
          tech={project.tech}
          ribbon={ribbonFor(project)}
          links={cardLinks(project, `${basePath}/${project.slug}`)}
          className={cellClass(i)}
        />
      ))}
    </div>
  )
}

/** The Projects page. */
export function ProjectsIndex({ site, caption }: { site: SiteConfig; caption: string }) {
  if (!isEnabled(site.key)) notFound()
  const projects = projectsFor(site.key)
  // Hidden until the first project (the nav and home page leave it out too).
  if (projects.length === 0) notFound()
  return (
    <Frame>
      <PageHead icon={<FolderCode />} title="Projects" caption={caption} />
      <Hatch />
      <ProjectGrid projects={projects} level={2} />
      <Hatch />
    </Frame>
  )
}

// A static export needs at least one path; the placeholder renders as not found.
export function projectParams(site: SiteConfig) {
  const slugs = isEnabled(site.key) ? projectsFor(site.key).map(({ slug }) => ({ slug })) : []
  return slugs.length > 0 ? slugs : [{ slug: '_' }]
}

export function projectMetadata(site: SiteConfig, slug: string): Metadata {
  const project = isEnabled(site.key) ? projectFor(site.key, slug) : null
  if (!project) return {}
  return pageMetadata(site, {
    title: project.title,
    description: project.summary,
    path: `/projects/${slug}`,
  })
}

/** One project's case study, with the previous and next ones under it. */
export function ProjectDetail({
  site,
  slug,
  extra,
}: {
  site: SiteConfig
  slug: string
  /** A site's own sections, after the write-up (the Product site's canvases). */
  extra?: ReactNode
}) {
  if (!isEnabled(site.key)) notFound()
  const all = projectsFor(site.key)
  const index = all.findIndex((p) => p.slug === slug)
  const project = all[index]
  if (!project) notFound()
  const prev = all[index - 1]
  const next = all[index + 1]
  const links = cardLinks(project, `/projects/${project.slug}`).filter((l) => l.kind !== 'page')
  const ribbon = ribbonFor(project)

  // Metrics fill the row: up to four across on wide screens, two on a phone. A cell gets a
  // right border unless it ends its row or the list.
  const metricCount = project.metrics.length
  const across = Math.min(metricCount, 4)
  const metricCols = {
    base: metricCount > 1 ? 'grid-cols-2' : 'grid-cols-1',
    md: ['', 'md:grid-cols-1', 'md:grid-cols-2', 'md:grid-cols-3', 'md:grid-cols-4'][across] ?? '',
  }
  const metricBorder = (i: number) => {
    const last = i === metricCount - 1
    const phone = i % 2 === 0 && !last ? 'border-r-2' : ''
    const wide = i % across !== across - 1 && !last ? 'md:border-r-2' : 'md:border-r-0'
    return `${phone} ${wide}`
  }

  const facts = [
    { label: 'Role', value: project.role },
    { label: 'Period', value: formatPeriod(project.start, project.end) },
    { label: 'Platforms', value: project.platforms.map((p) => platformLabel[p] ?? p).join(', ') },
    {
      label: 'Kind',
      value: project.employer
        ? `${kindLabel[project.kind]} · ${project.employer}`
        : kindLabel[project.kind],
    },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.summary ?? undefined,
    url: `${site.url}/projects/${project.slug}`,
    keywords: project.tech.join(', ') || undefined,
  }

  return (
    <Frame>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHead
        icon={<FolderCode />}
        title={project.title}
        caption={project.summary}
        action={
          links.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {links.slice(0, 2).map((link) => (
                <ActionLink
                  key={link.href}
                  href={link.href}
                  icon={link.kind === 'repo' ? <GitHubIcon className="size-3.5" /> : undefined}
                >
                  {link.label}
                </ActionLink>
              ))}
            </div>
          ) : null
        }
      />
      <Hatch />
      <div className="group relative px-6 py-6">
        <div className="relative overflow-hidden rounded-md border border-border">
          <Ribbon label={ribbon.label} tone={ribbon.tone} />
          <Shot
            title={project.title}
            image={project.images[0] ?? null}
            kicker={projectKicker(project)}
            tech={project.tech}
            index={Math.max(0, index)}
            summary={project.summary}
            large
          />
        </div>
      </div>
      {facts.length > 0 && <FactCells facts={facts} stacked />}

      {project.metrics.length > 0 && (
        <>
          <Rule />
          <dl className={`grid w-full ${metricCols.base} ${metricCols.md}`}>
            {project.metrics.map((m, i) => (
              <div
                key={m.label}
                className={`flex flex-col gap-1 border-b-2 border-dashed border-border px-6 py-5 ${metricBorder(i)}`}
              >
                <dt className="text-xs text-muted-foreground">{m.label}</dt>
                <dd className="text-xl font-semibold tracking-tight">{m.value}</dd>
              </div>
            ))}
          </dl>
        </>
      )}

      <article className="px-6 py-10">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">About {project.title}</h2>
        {project.highlights.length > 0 && (
          <ul className="mt-5 space-y-2 text-base text-muted-foreground">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-2">
                <span
                  aria-hidden
                  className="mt-2.5 size-1 shrink-0 rounded-full bg-muted-foreground/60"
                />
                {h}
              </li>
            ))}
          </ul>
        )}
        {Boolean(project.body) && (
          <div className="prose-web mt-8">
            <RichText value={project.body} />
          </div>
        )}
      </article>
      {extra}

      {project.tech.length > 0 && (
        <>
          <Rule />
          <section aria-labelledby="built-with" className="px-6 py-6">
            <h2 id="built-with" className="text-sm font-medium">
              Built with
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li
                  key={t}
                  className="flex items-center gap-2 rounded-md border border-dashed border-border px-3 py-1.5 text-xs"
                >
                  <span
                    aria-hidden
                    className="size-2 rounded-full"
                    style={{ backgroundColor: techColor(t) }}
                  />
                  {t}
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      <Hatch />
      <nav aria-label="More projects" className="grid w-full grid-cols-2">
        {prev ? (
          <Link
            href={`/projects/${prev.slug}`}
            className="group flex flex-col gap-1 border-r-2 border-b-2 border-dashed border-border px-6 py-4 hover:bg-muted/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
          >
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <ArrowLeft className="size-3" /> Previous
            </span>
            <span className="truncate text-sm font-medium">{prev.title}</span>
          </Link>
        ) : (
          <span className="border-r-2 border-b-2 border-dashed border-border" />
        )}
        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="group flex flex-col items-end gap-1 border-b-2 border-dashed border-border px-6 py-4 text-right hover:bg-muted/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
          >
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              Next <ArrowRight className="size-3" />
            </span>
            <span className="truncate text-sm font-medium">{next.title}</span>
          </Link>
        ) : (
          <Link
            href="/projects"
            className="flex flex-col items-end gap-1 border-b-2 border-dashed border-border px-6 py-4 text-right hover:bg-muted/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
          >
            <span className="text-xs text-muted-foreground">Back to</span>
            <span className="text-sm font-medium">All projects</span>
          </Link>
        )}
      </nav>
      <Hatch />
    </Frame>
  )
}
