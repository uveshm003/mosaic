// Content for the standalone sites, read from the build's snapshot. Each site reads one profile
// (its ListingProfileKey) and one resume variant.
import type { ListingProfileKey, ResumeVariant } from '@mosaic/content'
import type { Snapshot } from '@mosaic/content/snapshot'
import { loadBuildSnapshot } from '@mosaic/content/snapshot'
import type { Experience, Post, Project, Tech } from '@mosaic/content/payload-types'
import { resumeModel, type ResumeModel } from '@mosaic/resume'
import path from 'node:path'
import type { Badge } from '../components/Hero'
import type { Role } from '../components/Experience'
import type { CardLink } from '../components/ProjectCard'
import type { RibbonTone } from '../components/Ribbon'
import { architectureOf, canvasOf, caseRows, type Architecture, type ProductCanvas } from './canvas'
import {
  freelanceWordsOf,
  quotesOf,
  serviceViews,
  type FreelanceWords,
  type Quote,
  type ServiceView,
} from './freelance'
import { techColor } from './tech-colors'

export { techColor } from './tech-colors'
export type { Architecture, NodeKind, ProductCanvas } from './canvas'
export { serviceGroupLabel } from './freelance'
export type { EngagementStep, FreelanceWords, Quote, ServiceView } from './freelance'

let cached: Snapshot | null | undefined

/** The snapshot at the repo root. Builds run from apps/<site>. Null in a build without content. */
export function getSnapshot(): Snapshot | null {
  cached ??= loadBuildSnapshot({ repoRoot: path.resolve(process.cwd(), '../..'), env: process.env })
  return cached
}

function snapshot(): Snapshot {
  const loaded = getSnapshot()
  if (!loaded) throw new Error('No content snapshot. Run `pnpm preview` to export dev content.')
  return loaded
}

/** A site is built only when its profile is enabled in the admin. */
export const isEnabled = (key: ListingProfileKey) =>
  getSnapshot()?.globals.profiles[key]?.enabled ?? false

/**
 * Images the export copied into the site (`/media/...`) or absolute URLs. The static sites can't
 * serve the admin's own local uploads.
 */
export function imageUrl(value: unknown): string | null {
  const url =
    typeof value === 'object' && value !== null && 'url' in value
      ? (value as { url?: unknown }).url
      : null
  return typeof url === 'string' && /^(https?:\/\/|\/media\/)/.test(url) ? url : null
}

export interface Me {
  name: string
  location: string | null
  avatar: string | null
  email: string | null
  github: string | null
  githubLogin: string | null
  linkedin: string | null
}

export function me(): Me {
  const person = snapshot().globals.person
  const links = person.contactLinks ?? []
  const find = (test: (url: string) => boolean) => links.find((l) => test(l.url))?.url ?? null
  const email = find((url) => url.startsWith('mailto:'))?.slice('mailto:'.length) ?? null
  const github = find((url) => /github\.com\//.test(url))
  return {
    name: person.name ?? '',
    location: person.location ?? null,
    avatar: imageUrl(person.avatar),
    email,
    github,
    githubLogin: github ? (/github\.com\/([^/?#]+)/.exec(github)?.[1] ?? null) : null,
    linkedin: find((url) => /linkedin\.com\//.test(url)),
  }
}

export interface Hero {
  title: string | null
  tagline: string | null
  status: string | null
  headline: string
  /** The text's lines: the About bullets on a one-page site. */
  lines: string[]
  text: string | null
  badges: Badge[]
  talkTitle: string
  talkText: string | null
}

/** The profile's home-page words, with the tagline standing in for an empty headline. */
export function hero(key: ListingProfileKey): Hero {
  const settings = snapshot().globals.profiles[key]
  const h = settings?.hero
  return {
    title: settings?.title ?? null,
    tagline: settings?.tagline ?? null,
    status: h?.status ?? null,
    headline: h?.headline ?? settings?.tagline ?? '',
    lines: (h?.text ?? '')
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean),
    text: h?.text ?? null,
    badges: (h?.badges ?? []).map((b) => ({ label: b.label, tone: b.tone, icon: b.icon ?? null })),
    talkTitle: h?.talkTitle ?? 'Building something? Let’s talk.',
    talkText: h?.talkText ?? null,
  }
}

export interface ProjectView {
  id: number
  slug: string
  title: string
  summary: string | null
  highlights: string[]
  platforms: string[]
  tech: string[]
  demoStatus: Project['demoStatus']
  kind: Project['kind']
  role: string | null
  team: string | null
  employer: string | null
  start: string | null
  end: string | null
  repo: string | null
  live: string | null
  video: string | null
  stores: { store: string; url: string }[]
  metrics: { label: string; value: string }[]
  images: string[]
  body: unknown
  /** The request flow, for the architecture diagram. */
  architecture: Architecture | null
  /** Journey, decisions and before/after, for the product canvases. */
  canvas: ProductCanvas | null
}

// Per-profile wording from `overrides` wins over the base fields (spec: Data model).
function view(project: Project, profile: ListingProfileKey): ProjectView {
  const override = project.overrides?.find((row) => row.profile === profile)
  return {
    id: project.id,
    slug: project.slug,
    title: override?.title ?? project.title,
    summary: override?.summary ?? project.summary ?? null,
    highlights: override?.highlights?.map((row) => row.text) ?? [],
    platforms: project.platforms ?? [],
    tech: (project.tech ?? []).flatMap((tech: number | Tech) =>
      typeof tech === 'object' ? [tech.name] : [],
    ),
    demoStatus: project.demoStatus,
    kind: project.kind,
    role: project.role ?? null,
    team: project.team ?? null,
    employer: project.employer ?? null,
    start: project.period?.start ?? null,
    end: project.period?.end ?? null,
    repo: project.links?.repo ?? null,
    live: project.links?.live ?? null,
    video: project.links?.video ?? null,
    stores: (project.links?.store ?? []).map(({ store, url }) => ({ store, url })),
    metrics: (project.metrics ?? []).map(({ label, value }) => ({ label, value })),
    images: (project.media ?? []).map(imageUrl).filter((url): url is string => url !== null),
    body: project.body ?? null,
    architecture: architectureOf(project),
    canvas: canvasOf(project.canvas, imageUrl),
  }
}

/** A profile's projects in its override order; projects without one follow in export order. */
export function projectsFor(profile: ListingProfileKey): ProjectView[] {
  const order = (project: Project) =>
    project.overrides?.find((row) => row.profile === profile)?.order ?? Infinity
  return snapshot()
    .collections.projects.filter((project) => project.profiles?.includes(profile))
    .sort((a, b) => order(a) - order(b))
    .map((project) => view(project, profile))
}

export function projectFor(profile: ListingProfileKey, slug: string): ProjectView | null {
  return projectsFor(profile).find((project) => project.slug === slug) ?? null
}

/** The one-page sites' lists: products from work, then personal projects. */
export function productsAndProjects(profile: ListingProfileKey) {
  const all = projectsFor(profile)
  return {
    products: all.filter((p) => p.kind === 'work'),
    personal: all.filter((p) => p.kind === 'personal' || p.kind === 'freelance'),
    // One entry of this kind, whose body is the Open source paragraph.
    openSource: all.find((p) => p.kind === 'open-source' && Boolean(p.body)) ?? null,
  }
}

export interface CaseTable {
  title: string
  rows: { label: string; text: string }[]
}

/**
 * Product decisions written as labelled lines ("Situation: ...") in a decision's "why".
 * A decision without them belongs to the older canvas and is left out.
 */
export function caseTables(profile: ListingProfileKey): CaseTable[] {
  return projectsFor(profile).flatMap((p) =>
    (p.canvas?.decisions ?? []).flatMap((d) => {
      const rows = caseRows(d.why)
      return rows.length > 0 ? [{ title: d.question, rows }] : []
    }),
  )
}

/** The ribbon on a project card: what a visitor can do with it, or where it was built. */
export function ribbonFor(project: Pick<ProjectView, 'demoStatus' | 'kind' | 'live' | 'repo'>): {
  label: string
  tone: RibbonTone
} {
  if (project.live || project.demoStatus === 'live') return { label: 'Live', tone: 'live' }
  if (project.repo || project.kind === 'open-source') return { label: 'Open Source', tone: 'open' }
  if (project.kind === 'work') return { label: 'Shipped', tone: 'work' }
  if (project.kind === 'freelance') return { label: 'Client', tone: 'work' }
  return { label: 'Private', tone: 'private' }
}

const storeLabel: Record<string, string> = {
  'app-store': 'App Store',
  'play-store': 'Google Play',
  'microsoft-store': 'Microsoft Store',
  'mac-app-store': 'Mac App Store',
  other: 'Store',
}

/** The links row on a card: live site, repo, stores, video; the case study when none exist. */
export function cardLinks(project: ProjectView, caseStudy: string): CardLink[] {
  const links: CardLink[] = [
    ...(project.live ? [{ label: 'Live', href: project.live, kind: 'live' as const }] : []),
    ...(project.repo ? [{ label: 'GitHub', href: project.repo, kind: 'repo' as const }] : []),
    ...project.stores.map((s) => ({
      label: s.url.startsWith('https://pub.dev/') ? 'pub.dev' : (storeLabel[s.store] ?? 'Store'),
      href: s.url,
      kind: 'store' as const,
    })),
    ...(project.video ? [{ label: 'Video', href: project.video, kind: 'video' as const }] : []),
  ]
  return links.length > 0 ? links : [{ label: 'Case study', href: caseStudy, kind: 'page' }]
}

export const kindLabel: Record<Project['kind'], string> = {
  work: 'Work',
  freelance: 'Freelance',
  personal: 'Personal',
  'open-source': 'Open source',
}

export const platformLabel: Record<string, string> = {
  android: 'Android',
  ios: 'iOS',
  web: 'Web',
  macos: 'macOS',
  windows: 'Windows',
  linux: 'Linux',
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function formatMonth(iso: string | null): string {
  if (!iso) return 'Now'
  const d = new Date(iso)
  return `${MONTHS[d.getUTCMonth()] ?? ''} ${String(d.getUTCFullYear())}`
}

/** "Jan 2025 – Now", or empty when the start isn't known, so the row can be left out. */
export function formatPeriod(start: string | null, end: string | null): string {
  return start ? `${formatMonth(start)} – ${formatMonth(end)}` : ''
}

// Resume entries and bullets carry the variants they belong to; an empty list means every one.
const inVariant = (variants: readonly string[] | null | undefined, variant: ResumeVariant) =>
  !variants?.length || variants.includes(variant)

/** The roles in a resume variant, newest first, with that variant's bullets. */
export function roles(variant: ResumeVariant): Role[] {
  return snapshot()
    .collections.experience.filter((role) => inVariant(role.variants, variant))
    .sort((a, b) => (b.period?.start ?? '').localeCompare(a.period?.start ?? ''))
    .map((role: Experience) => ({
      title: role.title,
      employer: role.employer,
      employerDetail: role.employerDetail ?? null,
      location: role.location ?? null,
      period: formatPeriod(role.period?.start ?? null, role.period?.end ?? null),
      current: Boolean(role.period?.start && !role.period.end),
      highlights: (role.highlights ?? [])
        .filter((h) => inVariant(h.variants, variant))
        .map((h) => h.text),
    }))
}

/** The resume's languages line. */
export const languages = () => snapshot().globals.person.resume?.languages ?? null

/** Schools in a resume variant. */
export const schools = (variant: ResumeVariant) => resume(variant).schools

/** Whole years since the first role started, for "3+ years". */
export function yearsOfExperience(variant: ResumeVariant): number {
  const starts = snapshot()
    .collections.experience.filter((role) => inVariant(role.variants, variant))
    .map((role) => role.period?.start)
    .filter((start): start is string => Boolean(start))
    .sort()
  const first = starts[0]
  if (!first) return 0
  return Math.floor((Date.now() - new Date(first).getTime()) / (365.25 * 24 * 3600 * 1000))
}

/** Skills in a variant, grouped by category in order: the Tech Stack tabs. */
export function skillGroups(
  variant: ResumeVariant,
): { label: string; items: { name: string; color: string }[] }[] {
  const groups = new Map<string, { name: string; color: string }[]>()
  for (const skill of snapshot()
    .collections.skills.filter((s) => inVariant(s.variants, variant))
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))) {
    const list = groups.get(skill.category) ?? []
    if (!list.some((item) => item.name === skill.name)) {
      list.push({ name: skill.name, color: techColor(skill.name) })
    }
    groups.set(skill.category, list)
  }
  return [...groups].map(([label, items]) => ({ label, items }))
}

/** The resume variant as data, for the Resume page. */
export function resume(variant: ResumeVariant): ResumeModel {
  const { collections, globals } = snapshot()
  return resumeModel(
    {
      person: globals.person,
      experience: collections.experience,
      education: collections.education,
      skills: collections.skills,
      projects: collections.projects,
    },
    variant,
  )
}

// Posts -------------------------------------------------------------------------------------

interface LexicalNode {
  type?: string
  text?: string
  tag?: string
  children?: LexicalNode[]
}

const root = (value: unknown) => (value as { root?: LexicalNode } | null)?.root

function textOf(node: LexicalNode): string {
  if (node.type === 'text') return node.text ?? ''
  return (node.children ?? []).map(textOf).join(node.type === 'list' ? ' ' : '')
}

/** A rich-text field's top-level paragraphs as plain strings. */
export function paragraphs(value: unknown): string[] {
  return (root(value)?.children ?? [])
    .filter((node) => node.type === 'paragraph')
    .map(textOf)
    .map((text) => text.trim())
    .filter(Boolean)
}

/** Reading time at 220 words a minute, at least one. */
export function readMinutes(value: unknown): number {
  const words = textOf(root(value) ?? {})
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.round(words / 220))
}

/** The headings of a body, for a post's index. */
export function headings(value: unknown): { id: string; text: string }[] {
  return (root(value)?.children ?? [])
    .filter((node) => node.type === 'heading' && (node.tag === 'h2' || node.tag === 'h3'))
    .map((node) => {
      const text = textOf(node).trim()
      return { id: slugify(text), text }
    })
}

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export interface PostView {
  slug: string
  title: string
  excerpt: string | null
  minutes: number
  tags: string[]
  date: string | null
  type: Post['type']
  subject: string | null
  cover: string | null
  body: unknown
  canvas: ProductCanvas | null
}

/**
 * A tag as written by its technology when one matches ("ble" → "BLE", "objectbox" →
 * "ObjectBox"), otherwise with a capital first letter.
 */
export function tagLabel(tag: string): string {
  const { tech, skills } = snapshot().collections
  const known = [...tech.map((t) => t.name), ...skills.map((s) => s.name)].find(
    (name) => name.toLowerCase() === tag.toLowerCase(),
  )
  if (known) return known
  if (tag.length <= 3) return tag.toUpperCase()
  return tag.charAt(0).toUpperCase() + tag.slice(1)
}

function postView(post: Post): PostView {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: paragraphs(post.body)[0] ?? null,
    minutes: readMinutes(post.body),
    tags: (post.tags ?? []).map(tagLabel),
    date: post.publishedAt ?? null,
    type: post.type,
    subject: post.subject ?? null,
    cover: imageUrl(post.cover),
    body: post.body ?? null,
    canvas: canvasOf(post.canvas, imageUrl),
  }
}

/** A profile's posts, newest first. */
export function postsFor(profile: ListingProfileKey, types?: Post['type'][]): PostView[] {
  return snapshot()
    .collections.posts.filter(
      (post) =>
        post.site === 'personal' &&
        post.profiles?.includes(profile) &&
        (!types || types.includes(post.type)),
    )
    .sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''))
    .map(postView)
}

export function postFor(profile: ListingProfileKey, slug: string): PostView | null {
  return postsFor(profile).find((post) => post.slug === slug) ?? null
}

/** "2026-11-30". */
export const isoDate = (iso: string | null) => (iso ? iso.slice(0, 10) : '')

// Freelance ----------------------------------------------------------------------------------

/** Published services, in their admin order. */
export const services = (): ServiceView[] => serviceViews(snapshot())

/** The Freelance profile's own words: audience, process, principles and FAQ. */
export const freelanceWords = (): FreelanceWords => freelanceWordsOf(snapshot())

/** Testimonials with consent, general or about one of the profile's projects. */
export const quotesFor = (profile: ListingProfileKey): Quote[] =>
  quotesOf(
    snapshot().collections.testimonials,
    projectsFor(profile).map((p) => p.id),
  )

/**
 * A site's Projects and Blogs paths for its sitemap. Each index is built only when it has
 * entries, so an empty one is left out rather than listed as a 404.
 */
export function listingPaths(profile: ListingProfileKey): string[] {
  const projects = projectsFor(profile)
  const posts = postsFor(profile)
  return [
    ...(projects.length > 0
      ? ['/projects', ...projects.map(({ slug }) => `/projects/${slug}`)]
      : []),
    ...(posts.length > 0 ? ['/blogs', ...posts.map(({ slug }) => `/blogs/${slug}`)] : []),
  ]
}
