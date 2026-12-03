import type { Metadata } from 'next'
import { pageMetadata } from '../../../lib/seo'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@mosaic/ui'
import { ContactForm } from '../../../components/flutter/ContactForm'
import { DeviceMock } from '../../../components/flutter/DeviceMock'
import { ExperienceTabs } from '../../../components/flutter/ExperienceTabs'
import { SkillBoard } from '../../../components/flutter/SkillBoard'
import {
  currentProject,
  demoStatusLabel,
  experience,
  formatMonth,
  isEnabled,
  latestPosts,
  person,
  platformLabel,
  projectsFor,
  profile,
  skillsByCategory,
} from '../../../lib/content'
import { SITE_URL } from '../../../lib/site'

export function generateMetadata(): Metadata {
  if (!isEnabled('flutter')) return {}
  const seo = profile('flutter')
  return pageMetadata({
    title: seo.title ?? 'Flutter',
    description: seo.tagline,
    path: '/flutter',
    image: 'flutter',
  })
}

function SectionTitle({ id, children, note }: { id: string; children: string; note?: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-line pt-6">
      <h2
        id={`${id}-title`}
        className="font-display text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl"
      >
        {children}
      </h2>
      {note && <p className="text-sm text-muted">{note}</p>}
    </div>
  )
}

// What a hiring team needs comes first: who, the work, experience, skills and a way to get in
// touch. The terminal, playground and demo lab are one click away on /flutter/lab.
export default function FlutterHome() {
  if (!isEnabled('flutter')) notFound()

  const me = person()
  const name = me.name ?? ''
  const headline = me.headlines?.[0]?.text ?? ''
  const availability = me.headlines?.[1]?.text
  const work = projectsFor('flutter')
  const current = currentProject()
  const roles = experience('flutter')
  const skills = skillsByCategory('flutter')
  const posts = latestPosts(3)
  const links = me.contactLinks ?? []
  const github = links.find((l) => l.url.includes('github.com'))
  const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  // Only an open-ended role is "now"; between jobs the row is left out.
  const now = roles.find((r) => !r.period?.end)

  // The availability line already names the city, so it stands in for "Based in" when set.
  const facts = [
    ['Now', now && `${now.title}, ${now.employer}`],
    availability ? ['Availability', availability] : ['Based in', me.location],
  ].filter((row): row is [string, string] => Boolean(row[1]))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle: headline,
    homeLocation: me.location ? { '@type': 'Place', name: me.location } : undefined,
    url: `${SITE_URL}/flutter`,
    sameAs: links.filter((l) => l.url.startsWith('http')).map((l) => l.url),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <header className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow">Flutter · native Android</p>
            <h1
              className="rise mt-4 font-display text-[clamp(2.8rem,6.5vw,5.2rem)] leading-[0.92] font-extrabold tracking-[-0.03em]"
              aria-label={name}
            >
              {name.split(' ').map((word, w, words) => {
                // Letter index across the whole name, so the rise staggers left to right.
                const offset = words.slice(0, w).join(' ').length + (w > 0 ? 1 : 0)
                return (
                  <span key={w} aria-hidden className="inline-block whitespace-nowrap">
                    {Array.from(word).map((char, i) => (
                      <span key={i} style={{ ['--i' as string]: offset + i }}>
                        {char}
                      </span>
                    ))}
                    {w < words.length - 1 ? '\u00a0' : ''}
                  </span>
                )
              })}
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-snug sm:text-2xl">{headline}</p>
            <p className="mt-3 max-w-xl text-muted">{profile('flutter').tagline}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {github && (
                <a href={github.url} className="btn">
                  GitHub ↗
                </a>
              )}
              <a href="#work" className="btn-secondary">
                See the work
              </a>
              <a
                href="#contact"
                className="px-2 py-2 underline decoration-line decoration-2 underline-offset-8 transition hover:decoration-accent focus-visible:outline-2 focus-visible:outline-accent"
              >
                Contact
              </a>
            </div>
          </div>
          <aside aria-label="At a glance" className="card p-6">
            <dl className="divide-y divide-line">
              {facts.map(([label, value]) => (
                <div key={label} className="py-3 first:pt-0">
                  <dt className="eyebrow">{label}</dt>
                  <dd className="mt-1">{value}</dd>
                </div>
              ))}
              {current && (
                <div className="py-3 last:pb-0">
                  <dt className="eyebrow">Currently building</dt>
                  <dd className="mt-1">
                    {/* The current project can belong to another profile; link only to a
                        Flutter case study that exists. */}
                    {work.some((w) => w.slug === current.slug) ? (
                      <Link
                        href={`/flutter/${current.slug}`}
                        className="font-medium underline decoration-line decoration-2 underline-offset-4 hover:decoration-accent"
                      >
                        {current.title}
                      </Link>
                    ) : (
                      <span className="font-medium">{current.title}</span>
                    )}
                  </dd>
                </div>
              )}
            </dl>
          </aside>
        </header>

        <main className="space-y-24 pb-24">
          <section id="work" aria-labelledby="work-title" className="reveal scroll-mt-16">
            <SectionTitle id="work" note="Each one opens a case study.">
              Selected work
            </SectionTitle>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {work.map((project, index) => {
                const phone = project.platforms.some((p) => p === 'android' || p === 'ios')
                return (
                  <li key={project.id}>
                    <Link
                      href={`/flutter/${project.slug}`}
                      className="group card flex h-full flex-col p-4 transition hover:border-fg focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      <div className="grid h-48 place-items-center overflow-hidden rounded-[3px] bg-bg p-5">
                        <DeviceMock
                          kind={phone ? 'phone' : 'desktop'}
                          tone={index % 2 === 0 ? 'accent' : 'accent-2'}
                          label={project.title}
                        />
                      </div>
                      <div className="mt-5 flex items-center justify-between gap-3 text-xs text-muted">
                        <span>{project.start ? formatMonth(project.start) : ''}</span>
                        <span className="tracking-wide uppercase">
                          {demoStatusLabel[project.demoStatus]}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-xl leading-tight font-bold">
                        {project.title}
                        <span className="ml-1 inline-block text-accent transition-transform group-hover:translate-x-1">
                          →
                        </span>
                      </h3>
                      {project.summary && (
                        <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
                      )}
                      <p className="mt-auto pt-4 text-xs text-muted">
                        {project.platforms.map((p) => platformLabel[p]).join(' · ')}
                      </p>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>

          <section
            id="experience"
            aria-labelledby="experience-title"
            className="reveal scroll-mt-16"
          >
            <SectionTitle id="experience">Experience</SectionTitle>
            <ExperienceTabs
              items={roles.map((role) => ({
                id: String(role.id),
                employer: role.employer,
                employerDetail: role.employerDetail ?? null,
                title: role.title,
                period: `${formatMonth(role.period?.start ?? null)} – ${formatMonth(role.period?.end ?? null)}`,
                location: role.location ?? null,
                highlights: (role.highlights ?? []).map((h) => h.text),
              }))}
            />
          </section>

          <section id="skills" aria-labelledby="skills-title" className="reveal scroll-mt-16">
            <SectionTitle id="skills">Skills &amp; stack</SectionTitle>
            <SkillBoard groups={skills} />
          </section>

          <section id="about" aria-labelledby="about-title" className="reveal scroll-mt-16">
            <SectionTitle id="about">About</SectionTitle>
            <div className="max-w-3xl space-y-4 text-[1.05rem] leading-relaxed text-fg/85">
              <RichText value={me.about} />
            </div>
          </section>

          <section id="lab" aria-labelledby="lab-title" className="reveal scroll-mt-16">
            <SectionTitle id="lab" note="Flutter running in the browser.">
              Try it
            </SectionTitle>
            <ul className="grid gap-4 sm:grid-cols-3">
              {[
                ['/flutter/lab#demos', 'Demo lab', 'Real Flutter apps compiled for the web.'],
                [
                  '/flutter/lab#playground',
                  'Playground',
                  'The starter app: change it and watch the Dart.',
                ],
                ['/flutter/lab#terminal', 'Terminal', 'Ask about projects, skills and links.'],
              ].map(([href, title, text]) => (
                <li key={href}>
                  <Link
                    href={href ?? ''}
                    className="group card block h-full p-5 transition hover:border-fg focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <span className="font-display text-lg font-bold">
                      {title}
                      <span className="ml-1 inline-block text-accent transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                    <span className="mt-1 block text-sm text-muted">{text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {posts.length > 0 && (
            <section id="writing" aria-labelledby="writing-title" className="reveal scroll-mt-16">
              <SectionTitle id="writing">Writing</SectionTitle>
              <ul className="divide-y divide-line">
                {posts.map((post) => (
                  <li
                    key={post.id}
                    className="group flex flex-wrap items-baseline justify-between gap-2 py-4"
                  >
                    <span className="font-medium transition group-hover:text-accent">
                      {post.title}
                    </span>
                    <span className="text-sm text-muted">
                      {formatMonth(post.publishedAt ?? null)}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section id="contact" aria-labelledby="contact-title" className="reveal scroll-mt-16">
            <SectionTitle id="contact">Contact</SectionTitle>
            <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
              <div>
                <p className="max-w-md text-lg text-fg/85">
                  Have a project, a role or a question? Send a message and I’ll get back to you by
                  email.
                </p>
                <ul className="mt-6 space-y-2 text-sm">
                  {links.map((link) => (
                    <li key={link.url}>
                      <a
                        href={link.url}
                        className="text-muted underline decoration-line underline-offset-4 transition hover:text-fg hover:decoration-accent"
                      >
                        {link.label} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              {endpoint && siteKey ? <ContactForm endpoint={endpoint} siteKey={siteKey} /> : null}
            </div>
          </section>
        </main>
      </div>
    </>
  )
}
