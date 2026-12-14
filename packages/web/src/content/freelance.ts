// The Freelance site's content: services, its own words (audience, process, principles, FAQ)
// and testimonials.
import type { Service, Testimonial } from '@mosaic/content/payload-types'
import type { Snapshot } from '@mosaic/content/snapshot'

export interface ServiceView {
  title: string
  summary: string | null
  deliverables: string[]
  timeline: string | null
  group: NonNullable<Service['group']> | null
}

export const serviceGroupLabel: Record<NonNullable<Service['group']>, string> = {
  build: 'Build something new',
  fix: 'Fix or improve what exists',
  embed: 'Work inside your team',
}

export function serviceViews(snapshot: Snapshot): ServiceView[] {
  return [...snapshot.collections.services]
    .filter((s) => s._status !== 'draft')
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .map((s) => ({
      title: s.title,
      summary: s.summary ?? null,
      deliverables: (s.deliverables ?? []).map((d) => d.text),
      timeline: s.typicalTimeline ?? null,
      group: s.group ?? null,
    }))
}

export interface EngagementStep {
  title: string
  when: string | null
  summary: string | null
  youGet: string[]
  yourPart: string | null
}

export interface FreelanceWords {
  audience: string[]
  engagement: EngagementStep[]
  principles: { title: string; text: string | null }[]
  faq: { question: string; answer: string }[]
}

export function freelanceWordsOf(snapshot: Snapshot): FreelanceWords {
  const settings = snapshot.globals.profiles.freelance
  return {
    audience: (settings?.audience ?? []).map((row) => row.text),
    engagement: (settings?.engagement ?? []).map((step) => ({
      title: step.title,
      when: step.when ?? null,
      summary: step.summary ?? null,
      youGet: (step.youGet ?? []).map((row) => row.text),
      yourPart: step.yourPart ?? null,
    })),
    principles: (settings?.principles ?? []).map((row) => ({
      title: row.title,
      text: row.text ?? null,
    })),
    faq: (settings?.faq ?? []).map((row) => ({ question: row.question, answer: row.answer })),
  }
}

export interface Quote {
  quote: string
  name: string
  role: string | null
  company: string | null
}

/**
 * Testimonials that may be shown: published, with consent, and either general or about one of
 * the given projects.
 */
export function quotesOf(list: Testimonial[], projectIds: number[]): Quote[] {
  return list
    .filter((t) => {
      if (t._status === 'draft' || !t.consentConfirmed) return false
      const project = typeof t.project === 'object' ? t.project?.id : t.project
      return project == null || projectIds.includes(project)
    })
    .map((t) => ({
      quote: t.quote,
      name: t.name,
      role: t.role ?? null,
      company: t.company ?? null,
    }))
}
