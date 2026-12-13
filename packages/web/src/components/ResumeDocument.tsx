import type { ResumeModel } from '@mosaic/resume'
import type { ReactNode } from 'react'

function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mt-5 mb-2 border-b border-current/40 pb-0.5 text-[1.05rem] font-bold first:mt-0">
      {children}
    </h2>
  )
}

function Bullets({ items }: { items: string[] }) {
  if (items.length === 0) return null
  return (
    <ul className="mt-1 list-disc space-y-0.5 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

/** A resume variant set like the printed page: serif, ruled headings, one column. */
export function ResumeDocument({ model }: { model: ResumeModel }) {
  return (
    <article
      aria-label={`${model.name}, resume`}
      className="mx-auto w-full max-w-[800px] bg-white px-6 py-8 font-serif text-[13px] leading-snug text-neutral-900 shadow-sm sm:px-12 sm:py-10 dark:bg-[#1c1c1c] dark:text-neutral-100 print:max-w-none print:bg-white print:p-0 print:text-black print:shadow-none"
    >
      <header className="text-center">
        <h1 className="text-2xl font-bold">{model.name}</h1>
        {model.headline && <p className="text-base font-semibold">{model.headline}</p>}
        <p className="mt-1 flex flex-wrap justify-center gap-x-2 text-[12.5px]">
          {model.phone && <span>{model.phone}</span>}
          {model.contact.map((c) => (
            <a key={c.url} href={c.url} className="underline-offset-2 hover:underline">
              {c.label}
            </a>
          ))}
        </p>
      </header>

      {model.jobs.length > 0 && (
        <section className="mt-5">
          <Heading>Professional Experience</Heading>
          <div className="space-y-3">
            {model.jobs.map((job) => (
              <div key={`${job.employer}-${job.dates}`}>
                <p className="flex flex-wrap justify-between gap-x-4 font-bold">
                  <span>{job.employer}</span>
                  <span className="font-normal italic">{job.dates}</span>
                </p>
                <p className="flex flex-wrap justify-between gap-x-4 italic">
                  <span>{job.role}</span>
                  {job.location && <span>{job.location}</span>}
                </p>
                <Bullets items={job.bullets} />
              </div>
            ))}
          </div>
        </section>
      )}

      {model.skills.length > 0 && (
        <section>
          <Heading>Technical Skills</Heading>
          <ul className="space-y-0.5">
            {model.skills.map((group) => (
              <li key={group.category}>
                <strong>{group.category}:</strong> {group.names.join(', ')}
              </li>
            ))}
          </ul>
        </section>
      )}

      {model.projects.length > 0 && (
        <section>
          <Heading>Technical Projects</Heading>
          <div className="space-y-3">
            {model.projects.map((project) => (
              <div key={project.name}>
                <p>
                  <strong>{project.name}</strong>
                  {project.tagline && <span className="italic"> | {project.tagline}</span>}
                </p>
                <Bullets items={project.bullets} />
              </div>
            ))}
          </div>
        </section>
      )}

      {model.schools.length > 0 && (
        <section>
          <Heading>Education</Heading>
          {model.schools.map((school) => (
            <div key={school.institution}>
              <p className="flex flex-wrap justify-between gap-x-4 font-bold">
                <span>{school.institution}</span>
                <span className="font-normal italic">{school.dates}</span>
              </p>
              <p className="flex flex-wrap justify-between gap-x-4 italic">
                <span>{school.degree}</span>
                {school.location && <span>{school.location}</span>}
              </p>
              <Bullets items={school.bullets} />
            </div>
          ))}
        </section>
      )}

      {model.languages && (
        <p className="mt-4">
          <strong>Languages:</strong> {model.languages}
        </p>
      )}
    </article>
  )
}

/** The row of facts above the resume: ROLE • value, and so on. */
export function FactCells({
  facts,
  stacked = false,
}: {
  facts: { label: string; value: string }[]
  /** Label above value, for values too long for one line (a case study's role or team). */
  stacked?: boolean
}) {
  return (
    <dl className="grid w-full grid-cols-2 border-t-2 border-dashed border-border md:grid-cols-4">
      {facts.map((fact, i) => (
        <div
          key={fact.label}
          className={`flex min-w-0 border-b-2 border-dashed border-border px-4 py-4 text-sm ${stacked ? 'flex-col gap-1' : 'items-center gap-2'} ${i % 2 === 0 ? 'border-r-2' : 'md:border-r-2'} ${i === facts.length - 1 ? 'md:border-r-0' : ''}`}
        >
          <dt className="shrink-0 text-xs tracking-wide text-muted-foreground uppercase">
            {fact.label}
          </dt>
          {!stacked && (
            <span aria-hidden className="text-muted-foreground">
              •
            </span>
          )}
          <dd className={stacked ? 'leading-snug' : 'truncate'}>{fact.value}</dd>
        </div>
      ))}
    </dl>
  )
}
