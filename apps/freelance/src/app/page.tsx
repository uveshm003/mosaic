import { ActionLink, cellClass, Frame, Hatch, Section } from '@mosaic/web'
import {
  freelanceWords,
  isEnabled,
  me,
  quotesFor,
  serviceGroupLabel,
  services,
  type ServiceView,
} from '@mosaic/web/content'
import { jsonLdHtml } from '@mosaic/web/site'
import { GitHubBlock, HomeTop, ProjectsSection } from '@mosaic/web/views'
import { CircleHelp, Handshake, Mail, Quote, Users, Workflow, Wrench } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContactForm } from '../components/ContactForm'
import { pageMetadata } from '../lib/seo'
import { site } from '../lib/site'

export function generateMetadata(): Metadata {
  return pageMetadata({ title: null, path: '/' })
}

function ServiceCell({ service, className }: { service: ServiceView; className: string }) {
  return (
    <div className={`flex flex-col gap-2 px-6 py-5 ${className}`}>
      <h3 className="text-base font-semibold tracking-tight">{service.title}</h3>
      {service.summary && <p className="text-sm text-muted-foreground">{service.summary}</p>}
      {service.deliverables.length > 0 && (
        <ul className="mt-1 space-y-1 text-sm">
          {service.deliverables.map((d) => (
            <li key={d} className="flex gap-2">
              <span aria-hidden className="text-emerald-700 dark:text-emerald-400">
                ✓
              </span>
              {d}
            </li>
          ))}
        </ul>
      )}
      {service.timeline && (
        <p className="mt-auto pt-2 font-mono text-xs text-muted-foreground">
          Typically {service.timeline}
        </p>
      )}
    </div>
  )
}

export default function Home() {
  if (!isEnabled(site.key)) notFound()
  const person = me()
  const words = freelanceWords()
  const all = services()
  const quotes = quotesFor(site.key)
  const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  // Services in their groups, in the groups' order; ungrouped ones last.
  const groups = [
    ...(Object.keys(serviceGroupLabel) as (keyof typeof serviceGroupLabel)[]).map((g) => ({
      label: serviceGroupLabel[g],
      items: all.filter((s) => s.group === g),
    })),
    { label: 'More', items: all.filter((s) => s.group === null) },
  ].filter((g) => g.items.length > 0)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${person.name}, freelance app developer`,
    url: site.url,
    provider: { '@type': 'Person', name: person.name },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: all.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, description: s.summary ?? undefined },
      })),
    },
  }

  return (
    <Frame>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
      <HomeTop site={site} subject="A project for you" resume={null} />

      {all.length > 0 && (
        <Section
          id="services"
          icon={<Wrench />}
          title="Services"
          caption="What I can take on, grouped by where you are."
          link={{ href: '#contact', label: 'start a project' }}
        >
          <div className="w-full">
            {groups.map((g) => (
              <div key={g.label}>
                <p className="border-y-2 border-dashed border-border px-6 py-2 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                  {g.label}
                </p>
                <div className="grid w-full grid-cols-1 md:grid-cols-2">
                  {g.items.map((s, i) => (
                    <ServiceCell
                      key={s.title}
                      service={s}
                      className={cellClass(i, g.items.length % 2 === 1)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {words.audience.length > 0 && (
        <>
          <Hatch />
          <Section
            id="audience"
            icon={<Users />}
            title="Who I work with"
            caption="If one of these sounds like you, we should talk."
            link={null}
          >
            <ul className="flex w-full flex-wrap gap-2 px-6 py-5">
              {words.audience.map((a) => (
                <li
                  key={a}
                  className="rounded-md border border-dashed border-border px-3 py-1.5 text-sm"
                >
                  {a}
                </li>
              ))}
            </ul>
          </Section>
        </>
      )}

      {words.engagement.length > 0 && (
        <>
          <Hatch />
          <Section
            id="process"
            icon={<Workflow />}
            title="How a project runs"
            caption="From the first call to the release, and what each step needs from you."
            link={null}
          >
            <ol className="w-full">
              {words.engagement.map((step, i) => (
                <li
                  key={step.title}
                  className="grid gap-3 border-t-2 border-dashed border-border px-6 py-5 md:grid-cols-[12rem_1fr]"
                >
                  <div>
                    <p className="font-mono text-xs text-muted-foreground">
                      {String(i + 1).padStart(2, '0')}
                      {step.when ? ` · ${step.when}` : ''}
                    </p>
                    <h3 className="mt-1 text-base font-semibold">{step.title}</h3>
                  </div>
                  <div className="space-y-3 text-sm">
                    {step.summary && <p className="text-muted-foreground">{step.summary}</p>}
                    {step.youGet.length > 0 && (
                      <div>
                        <p className="font-medium">You get</p>
                        <ul className="mt-1 space-y-1">
                          {step.youGet.map((g) => (
                            <li key={g} className="flex gap-2">
                              <span aria-hidden className="text-emerald-700 dark:text-emerald-400">
                                ✓
                              </span>
                              {g}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {step.yourPart && (
                      <p>
                        <span className="font-medium">Your part: </span>
                        <span className="text-muted-foreground">{step.yourPart}</span>
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </Section>
        </>
      )}

      {words.principles.length > 0 && (
        <>
          <Hatch />
          <Section
            id="principles"
            icon={<Handshake />}
            title="What working with me is like"
            caption="The habits you can count on."
            link={null}
          >
            <div className="grid w-full grid-cols-1 md:grid-cols-2">
              {words.principles.map((p, i) => (
                <div
                  key={p.title}
                  className={`px-6 py-5 ${cellClass(i, words.principles.length % 2 === 1)}`}
                >
                  <h3 className="text-base font-semibold">{p.title}</h3>
                  {p.text && <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>}
                </div>
              ))}
            </div>
          </Section>
        </>
      )}

      <ProjectsSection site={site} title="Client Work" />

      {quotes.length > 0 && (
        <>
          <Hatch />
          <Section
            id="kind-words"
            icon={<Quote />}
            title="Kind words"
            caption="From people I’ve built with."
            link={null}
          >
            <div className="grid w-full grid-cols-1 md:grid-cols-2">
              {quotes.map((q, i) => (
                <figure
                  key={`${q.name}-${String(i)}`}
                  className={`flex flex-col gap-3 px-6 py-5 ${cellClass(i, quotes.length % 2 === 1)}`}
                >
                  <blockquote className="text-sm leading-relaxed">“{q.quote}”</blockquote>
                  <figcaption className="mt-auto text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">{q.name}</span>
                    {[q.role, q.company].filter(Boolean).length > 0 &&
                      ` · ${[q.role, q.company].filter(Boolean).join(', ')}`}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Section>
        </>
      )}

      <GitHubBlock />

      {words.faq.length > 0 && (
        <>
          <Hatch />
          <Section
            id="faq"
            icon={<CircleHelp />}
            title="Questions"
            caption="Things people usually ask first."
            link={null}
          >
            <div className="w-full">
              {words.faq.map((f) => (
                <details
                  key={f.question}
                  className="group border-t-2 border-dashed border-border px-6 py-4"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <span
                      aria-hidden
                      className="font-mono text-muted-foreground transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-2 text-sm text-muted-foreground">{f.answer}</p>
                </details>
              ))}
            </div>
          </Section>
        </>
      )}

      <Hatch />
      <Section
        id="contact"
        icon={<Mail />}
        title="Start a project"
        caption="Tell me what you’re building. I read every message and reply by email."
        link={null}
      >
        <div className="w-full px-6 py-6">
          {endpoint && siteKey ? (
            <ContactForm
              endpoint={endpoint}
              siteKey={siteKey}
              projectTypes={all.map((s) => s.title)}
            />
          ) : (
            person.email && (
              <ActionLink href={`mailto:${person.email}?subject=A%20project%20for%20you`}>
                Email {person.email}
              </ActionLink>
            )
          )}
        </div>
      </Section>
      <Hatch />
    </Frame>
  )
}
