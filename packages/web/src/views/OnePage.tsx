import { Analytics, RichText } from '@mosaic/ui'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { CopyText } from '../components/CopyText'
import { drawing } from '../components/Drawings'
import { SkipLink } from '../components/Frame'
import { Points } from '../components/Points'
import { ProductList, type ProductRow } from '../components/ProductList'
import { SiteMenu } from '../components/SiteMenu'
import { ThemeToggle } from '../components/ThemeToggle'
import {
  cardLinks,
  caseTables,
  getSnapshot,
  hero,
  isEnabled,
  languages,
  me,
  platformLabel,
  productsAndProjects,
  roles,
  schools,
  skillGroups,
  yearsOfExperience,
  type ProjectView,
} from '../content'
import { MARK_LEVELS } from '../mark'
import { projectMedia } from '../media'
import type { SiteConfig } from '../site'
import { themeScript } from '../theme'
import { PersonJsonLd } from './Home'

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

/** The "U" from mark.ts without its tile, in the page's own green. */
function PixelMark({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 46 46" aria-hidden className={className}>
      {MARK_LEVELS.flatMap((row, r) =>
        row.map((level, c) => (
          <rect
            key={`${String(r)}-${String(c)}`}
            x={c * 9.5}
            y={r * 9.5}
            width={8}
            height={8}
            rx={1.6}
            // Levels 0 and 1 are the graph's quiet days; the letter is the rest.
            className={level > 1 || (r === 4 && c > 0 && c < 4) ? 'fill-primary' : 'fill-border'}
          />
        )),
      )}
    </svg>
  )
}

/** The sections this site has content for, in page order, with its other pages: the menu. */
function sections(site: SiteConfig) {
  if (!isEnabled(site.key)) return []
  const { products, personal } = productsAndProjects(site.key)
  return [
    ...(site.key === 'product' && caseTables(site.key).length > 0
      ? [{ href: '/#decisions', label: 'Decisions' }]
      : []),
    ...(roles(site.variant).length > 0 ? [{ href: '/#experience', label: 'Experience' }] : []),
    ...(products.length > 0 ? [{ href: '/#products', label: 'Products' }] : []),
    ...(personal.length > 0 ? [{ href: '/#projects', label: 'Projects' }] : []),
    ...(site.pages ?? []),
    { href: '/#contact', label: 'Contact' },
  ]
}

/** The document around a one-page site: header with section links, footer and analytics. */
export function OnePageShell({
  site,
  fontClass,
  children,
}: {
  site: SiteConfig
  fontClass: string
  children: ReactNode
}) {
  // Runs the production guard on every build, before any page reads content.
  const snapshot = getSnapshot()
  return (
    <html lang="en" className={`one-page ${fontClass}`} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SkipLink />
        <header className="sticky top-0 z-40 border-b border-border bg-background">
          <nav aria-label="Main" className="column flex h-14 items-center gap-4 text-sm sm:gap-5">
            <Link href="/" aria-label="Home" className={`mr-auto ${focus}`}>
              <PixelMark className="size-[22px]" />
            </Link>
            <SiteMenu links={sections(site)} />
            <ThemeToggle />
          </nav>
        </header>
        {children}
        <footer className="mt-7 border-t border-border">
          <p className="column pt-5 pb-12 text-sm text-muted-foreground">
            © {new Date().getFullYear()} {site.name}
          </p>
        </footer>
        <Analytics token={snapshot?.globals.siteSettings.analyticsToken} />
      </body>
    </html>
  )
}

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 py-6.5">
      <h2 id={`${id}-title`} className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1 pl-5 marker:text-muted-foreground">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function Facts({ rows }: { rows: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="divide-y divide-border border-y border-border">
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid grid-cols-[92px_1fr] gap-3 py-2 sm:grid-cols-[140px_1fr]"
        >
          <dt className="text-muted-foreground">{row.label}</dt>
          <dd className="text-foreground">{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}

const row = (project: ProjectView): ProductRow => ({
  slug: project.slug,
  title: project.title,
  role:
    project.kind === 'personal' || !project.role
      ? null
      : [project.role, project.employer].filter(Boolean).join(', '),
  summary: project.summary,
  platforms: project.platforms.map((p) => platformLabel[p] ?? p),
  highlights: project.highlights,
  tech: project.tech,
  links: cardLinks(project, '')
    .filter((l) => l.kind !== 'page')
    .map((l) => ({
      label: l.kind !== 'live' ? l.label : project.kind === 'work' ? 'Product page' : 'Website',
      href: l.href,
    })),
  drawing: drawing(project.slug),
  media: projectMedia[project.slug],
})

/** A whole portfolio on one page. `children` go after About. */
export function OnePage({ site, children }: { site: SiteConfig; children?: ReactNode }) {
  const person = me()
  const words = hero(site.key)
  const jobs = roles(site.variant)
  const current = jobs.find((job) => job.current)
  const years = yearsOfExperience(site.variant)
  const status = words.badges.find((b) => b.tone === 'live')?.label
  const place = words.badges.find((b) => b.icon === 'pin')?.label
  const cases = site.key === 'product' ? caseTables(site.key) : []
  const { products, personal, openSource } = productsAndProjects(site.key)
  const skills = skillGroups(site.variant)
  const education = schools(site.variant)
  const spoken = languages()

  const facts = [
    { label: 'Role', value: current && `${current.title}, ${current.employer}` },
    {
      label: 'Status',
      value: status && (
        <span className="inline-block rounded-[5px] bg-primary-soft px-2.5 text-sm leading-6 text-primary">
          {status}
        </span>
      ),
    },
    { label: 'Experience', value: years > 0 && `${String(years)}+ years` },
    { label: 'Location', value: [person.location, place].filter(Boolean).join('. ') },
    { label: 'Languages', value: spoken },
    { label: 'Email', value: person.email && <CopyText text={person.email} /> },
  ].filter((fact) => Boolean(fact.value))

  const links = [
    { label: 'GitHub', href: person.github },
    { label: 'LinkedIn', href: person.linkedin },
    { label: 'Resume', href: site.resumePdf },
    { label: 'Email', href: person.email && `mailto:${person.email}` },
  ].filter((l): l is { label: string; href: string } => Boolean(l.href))

  return (
    <main id="main" className="column text-[15.5px] leading-relaxed">
      <PersonJsonLd site={site} />
      <div className="flex items-start gap-4 pt-9 pb-6 sm:items-center sm:gap-5.5 sm:pt-13 sm:pb-8.5">
        <PixelMark className="mt-1 size-13 shrink-0 sm:mt-0 sm:size-18" />
        <div>
          <h1 className="text-[27px] leading-tight font-semibold tracking-tight text-foreground sm:text-[33px]">
            {person.name}
          </h1>
          <p className="mt-1.5 max-w-[50ch] text-[16.5px] text-pretty">{words.headline}</p>
        </div>
      </div>
      <Facts rows={facts} />
      <ul className="mt-4.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              {...(l.label === 'Email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
              className={`flex justify-between rounded-lg border border-border px-3.5 py-2.5 text-foreground hover:border-primary ${focus}`}
            >
              {l.label}
              <span aria-hidden className="text-muted-foreground">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>

      {words.lines.length > 0 && (
        <Block id="about" title="About">
          <Bullets items={words.lines} />
        </Block>
      )}

      {children}

      {cases.length > 0 && (
        <Block id="decisions" title="Product decisions">
          <p className="-mt-2 mb-4 text-[14.5px] text-muted-foreground">
            Decisions I was part of, and what came of them.
          </p>
          <div className="space-y-3.5">
            {cases.map((c) => (
              <div key={c.title} className="overflow-hidden rounded-[10px] border border-border">
                <h3 className="border-b border-border bg-muted px-4.5 py-3.5 text-[16.5px] font-semibold text-foreground">
                  {c.title}
                </h3>
                <dl className="divide-y divide-border">
                  {c.rows.map((r) => (
                    <div
                      key={r.label}
                      className="grid gap-x-3 px-4.5 py-2.5 sm:grid-cols-[140px_1fr]"
                    >
                      <dt className="text-muted-foreground">{r.label}</dt>
                      <dd>{r.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </Block>
      )}

      {jobs.length > 0 && (
        <Block id="experience" title="Experience">
          <div className="space-y-8">
            {jobs.map((job) => (
              <div key={`${job.employer}-${job.period}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-[20px] leading-tight font-semibold tracking-tight text-foreground">
                    {job.employer}
                    {job.employerDetail && ` (${job.employerDetail})`}
                  </h3>
                  <span className="text-[16px] text-muted-foreground">
                    {job.period.replace(' – Now', ' to present').replace(' – ', ' to ')}
                  </span>
                </div>
                <p className="mt-1 mb-2.5 text-[16px] text-muted-foreground">{job.title}</p>
                <Points items={job.highlights} of={job.employer} />
              </div>
            ))}
          </div>
        </Block>
      )}

      {products.length > 0 && (
        <Block id="products" title="Products I've worked on">
          <p className="-mt-2 mb-4 text-[14.5px] text-muted-foreground">
            The pictures are simple drawings, not screenshots of the products.
          </p>
          <ProductList filter rows={products.map(row)} />
        </Block>
      )}

      {personal.length > 0 && (
        <Block id="projects" title="Personal projects">
          <ProductList rows={personal.map(row)} />
        </Block>
      )}

      {openSource && (
        <Block id="open-source" title="Open source">
          <div className="[&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4">
            <RichText value={openSource.body} />
          </div>
          {site.openSourcePage && (
            <Link
              href={site.openSourcePage}
              className={`mt-3.5 inline-block rounded-[7px] border border-border px-4.5 py-2 font-semibold text-foreground hover:border-primary ${focus}`}
            >
              See all contributions
            </Link>
          )}
        </Block>
      )}

      {skills.length > 0 && (
        <Block id="skills" title="Skills">
          <Facts
            rows={skills.map((group) => ({
              label: group.label,
              value: (
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="rounded-[5px] border border-border bg-muted px-2 text-sm leading-6"
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>
              ),
            }))}
          />
          {words.status && <p className="mt-3.5">{words.status}</p>}
        </Block>
      )}

      {education.length > 0 && (
        <Block id="education" title="Education">
          {education.map((school) => (
            <div key={school.institution}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-[20px] leading-tight font-semibold tracking-tight text-foreground">
                  {school.degree}
                </h3>
                <span className="text-[16px] text-muted-foreground">
                  {school.dates.replace(' - ', ' to ')}
                </span>
              </div>
              <p className="mt-1 text-[16px] text-muted-foreground">{school.institution}</p>
            </div>
          ))}
        </Block>
      )}

      <Block id="contact" title="Contact">
        {words.talkText && <p>{words.talkText}</p>}
        <p className="mt-3.5 flex flex-wrap gap-2">
          {person.email && (
            <a
              href={`mailto:${person.email}`}
              className={`rounded-[7px] border border-primary bg-primary px-4.5 py-2 font-semibold text-on-primary ${focus}`}
            >
              Email me
            </a>
          )}
          {person.linkedin && (
            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-[7px] border border-border px-4.5 py-2 font-semibold text-foreground hover:border-primary ${focus}`}
            >
              LinkedIn
            </a>
          )}
        </p>
      </Block>
    </main>
  )
}
