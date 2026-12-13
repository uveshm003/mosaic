import type { ResumeVariant } from '@mosaic/content'
type Maybe<T> = T | null | undefined
type Variants = Maybe<readonly string[]>
type Period = Maybe<{ start?: Maybe<string>; end?: Maybe<string> }>
type Rows = Maybe<readonly { text: string; variants?: Variants }[]>

/**
 * What the resume is built from: the same content the sites use, read from the snapshot.
 * Declared structurally, so snapshot documents fit without pulling in Payload's types.
 */
export interface ResumeContent {
  person: {
    name?: Maybe<string>
    contactLinks?: Maybe<readonly { url: string }[]>
    resume?: Maybe<{
      name?: Maybe<string>
      phone?: Maybe<string>
      languages?: Maybe<string>
      headlines?: Maybe<readonly { variant: string; text: string }[]>
    }>
  }
  experience: readonly {
    title: string
    employer: string
    employerDetail?: Maybe<string>
    location?: Maybe<string>
    period?: Period
    highlights?: Rows
    variants?: Variants
    order?: Maybe<number>
  }[]
  education: readonly {
    institution: string
    degree: string
    field?: Maybe<string>
    location?: Maybe<string>
    period?: Period
    highlights?: Rows
    variants?: Variants
    order?: Maybe<number>
  }[]
  skills: readonly { name: string; category: string; variants?: Variants; order?: Maybe<number> }[]
  projects: readonly {
    title: string
    resume?: Maybe<
      readonly {
        variants?: Variants
        title?: Maybe<string>
        order?: Maybe<number>
        tagline?: Maybe<string>
        bullets?: Maybe<readonly { text: string }[]>
      }[]
    >
  }[]
}

// Month names fixed in English: Intl gives "Sept" in some locales, the resumes say "Sep".
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const month = (iso: string) => {
  const d = new Date(iso)
  return `${MONTHS[d.getUTCMonth()] ?? ''} ${String(d.getUTCFullYear())}`
}
const year = (iso: string) => String(new Date(iso).getUTCFullYear())

function range(period: Period, format: (iso: string) => string): string {
  const start = period?.start ? format(period.start) : ''
  const end = period?.end ? format(period.end) : 'Present'
  return start ? `${start} - ${end}` : end
}

/** Includes rows flagged for the variant; rows with no flags count for every variant. */
const inVariant = (variants: Variants, variant: ResumeVariant) =>
  !variants || variants.length === 0 || variants.includes(variant)

const byOrder = <T extends { order?: Maybe<number> }>(a: T, b: T) => (a.order ?? 0) - (b.order ?? 0)

/** "github.com/name" from "https://www.github.com/name/"; the address from a mailto link. */
export function linkLabel(url: string): string {
  if (url.startsWith('mailto:')) return url.slice('mailto:'.length)
  return url
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/$/, '')
}

const texts = (rows: Rows, variant: ResumeVariant) =>
  (rows ?? []).filter((row) => inVariant(row.variants, variant)).map((row) => row.text)

/** One resume variant as data: what the Markdown export and the sites' resume pages show. */
export interface ResumeModel {
  name: string
  headline: string | null
  phone: string | null
  contact: { label: string; url: string }[]
  jobs: {
    employer: string
    role: string
    location: string | null
    dates: string
    current: boolean
    bullets: string[]
  }[]
  skills: { category: string; names: string[] }[]
  projects: { name: string; tagline: string | null; bullets: string[] }[]
  schools: {
    institution: string
    degree: string
    location: string | null
    dates: string
    bullets: string[]
  }[]
  languages: string | null
}

export function resumeModel(content: ResumeContent, variant: ResumeVariant): ResumeModel {
  const { person } = content
  const resume = person.resume

  const skills = content.skills.filter((s) => inVariant(s.variants, variant)).sort(byOrder)
  const groups = new Map<string, string[]>()
  for (const s of skills) groups.set(s.category, [...(groups.get(s.category) ?? []), s.name])

  return {
    name: resume?.name ?? person.name ?? '',
    headline: resume?.headlines?.find((h) => h.variant === variant)?.text ?? null,
    phone: resume?.phone ?? null,
    contact: (person.contactLinks ?? []).map((l) => ({ label: linkLabel(l.url), url: l.url })),
    jobs: content.experience
      .filter((e) => inVariant(e.variants, variant))
      .sort(byOrder)
      .map((job) => ({
        employer: job.employer,
        role: job.employerDetail ? `${job.title} · ${job.employerDetail}` : job.title,
        location: job.location ?? null,
        dates: range(job.period, month),
        current: !job.period?.end,
        bullets: texts(job.highlights, variant),
      })),
    skills: [...groups].map(([category, names]) => ({ category, names })),
    projects: content.projects
      .flatMap((p) =>
        (p.resume ?? [])
          .filter((row) => inVariant(row.variants, variant))
          .slice(0, 1)
          .map((row) => ({ ...row, name: row.title ?? p.title })),
      )
      .sort(byOrder)
      .map((p) => ({
        name: p.name,
        tagline: p.tagline ?? null,
        bullets: (p.bullets ?? []).map((b) => b.text),
      })),
    schools: content.education
      .filter((e) => inVariant(e.variants, variant))
      .sort(byOrder)
      .map((school) => ({
        institution: school.institution,
        degree: school.field ? `${school.degree}, ${school.field}` : school.degree,
        location: school.location ?? null,
        dates: range(school.period, year),
        bullets: texts(school.highlights, variant),
      })),
    languages: resume?.languages ?? null,
  }
}

/**
 * Renders one resume variant as Markdown in the exact structure of Uvesh's existing resume
 * files: name, headline, contact line, then Professional Experience, Technical Skills,
 * Technical Projects and Education, and a closing Languages line.
 */
export function renderResume(content: ResumeContent, variant: ResumeVariant): string {
  const model = resumeModel(content, variant)
  const lines: string[] = []
  const block = (...more: string[]) => lines.push(...more, '')
  const list = (items: string[]) => items.map((text) => `- ${text}`)

  block(`# ${model.name}`)
  if (model.headline) block(`**${model.headline}**`)
  const contact = [
    ...(model.phone ? [model.phone] : []),
    ...model.contact.map((l) => `[${l.label}](${l.url})`),
  ]
  if (contact.length > 0) block(contact.join(' · '))

  if (model.jobs.length > 0) {
    block('## Professional Experience')
    for (const job of model.jobs) {
      lines.push(`**${job.employer}** | ${job.dates}  `)
      block(`*${job.role}*${job.location ? ` | ${job.location}` : ''}`)
      if (job.bullets.length > 0) block(...list(job.bullets))
    }
  }

  if (model.skills.length > 0) {
    block('## Technical Skills')
    block(...model.skills.map((g) => `- **${g.category}:** ${g.names.join(', ')}`))
  }

  if (model.projects.length > 0) {
    block('## Technical Projects')
    for (const p of model.projects) {
      block(`**${p.name}**${p.tagline ? ` | ${p.tagline}` : ''}`)
      if (p.bullets.length > 0) block(...list(p.bullets))
    }
  }

  if (model.schools.length > 0) {
    block('## Education')
    for (const school of model.schools) {
      lines.push(`**${school.institution}** | ${school.dates}  `)
      block(`*${school.degree}*${school.location ? ` | ${school.location}` : ''}`)
      if (school.bullets.length > 0) block(...list(school.bullets))
    }
  }

  if (model.languages) block(`**Languages:** ${model.languages}`)

  // One trailing newline, like the source files.
  return `${lines.join('\n').trimEnd()}\n`
}
