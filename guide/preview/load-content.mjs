// Turns the content files in guide/content/ into snapshot documents for the local preview.
//
// Each file is Markdown with YAML front matter, in the shape of its template in
// guide/templates/. A file whose slug matches a real project or post overrides that document's
// fields in the preview only; any other file adds a new document. Every touched document is
// marked `_seed: true`, so a production build refuses the preview snapshot
// (packages/content/src/snapshot/guard.ts).
//
// Marks for guide/content-reference.md:
//   _dummy: true           the whole document is placeholder content (front matter `dummy: true`)
//   _notInAdmin: true      real words, written in a file but not entered in the admin yet
//   _fileFields: [...]     fields that came from a file, on a real document
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { parse as parseYaml } from 'yaml'

// A fixed stamp, so rerunning the preview doesn't rewrite the committed preview snapshot.
const now = '2026-01-01T00:00:00.000Z'
let rowId = 0
const rid = () => `c0ffee${String(++rowId).padStart(18, '0')}`

// ── Files ─────────────────────────────────────────────────────────────────────────────────
function readContentFile(file) {
  const raw = readFileSync(file, 'utf8').replace(/\r\n?/g, '\n')
  const match = raw.match(/^---\n([\s\S]*?)\n?---\n?([\s\S]*)$/)
  if (!match) throw new Error(`${file}: expected YAML front matter between --- lines`)
  const data = parseYaml(match[1]) ?? {}
  return { file, data, body: match[2].trim() }
}

const mdFiles = (dir) =>
  existsSync(dir)
    ? readdirSync(dir)
        .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
        .map((f) => readContentFile(path.join(dir, f)))
    : []

// ── Markdown to Lexical (the subset the site renders) ─────────────────────────────────────
const base = { format: '', indent: 0, version: 1, direction: 'ltr' }
const textNode = (text, format = 0) => ({
  type: 'text',
  text,
  format,
  style: '',
  mode: 'normal',
  detail: 0,
  version: 1,
})

/** **bold**, *italic*, `code` and [links](url) inside one line of text. */
function inline(line) {
  const out = []
  const re = /(\*\*([^*]+)\*\*)|(\*([^*]+)\*)|(`([^`]+)`)|(\[([^\]]+)\]\(([^)]+)\))/g
  let last = 0
  for (const m of line.matchAll(re)) {
    if (m.index > last) out.push(textNode(line.slice(last, m.index)))
    if (m[2]) out.push(textNode(m[2], 1))
    else if (m[4]) out.push(textNode(m[4], 2))
    else if (m[6]) out.push(textNode(m[6], 16))
    else
      out.push({
        ...base,
        type: 'link',
        fields: { url: m[9], newTab: false, linkType: 'custom' },
        children: [textNode(m[8])],
      })
    last = m.index + m[0].length
  }
  if (last < line.length) out.push(textNode(line.slice(last)))
  return out
}

export function markdownToLexical(md) {
  const children = []
  const bullet = /^\s*[-*]\s+/
  const numbered = /^\s*\d+\.\s+/
  let paragraph = []
  let items = []
  let ordered = false
  const flushParagraph = () => {
    if (paragraph.length)
      children.push({ ...base, type: 'paragraph', textFormat: 0, textStyle: '', children: inline(paragraph.join(' ')) })
    paragraph = []
  }
  const flushList = () => {
    if (items.length)
      children.push({
        ...base,
        type: 'list',
        listType: ordered ? 'number' : 'bullet',
        start: 1,
        tag: ordered ? 'ol' : 'ul',
        children: items.map((text, i) => ({ ...base, type: 'listitem', value: i + 1, children: inline(text) })),
      })
    items = []
  }
  for (const raw of md.split('\n')) {
    const line = raw.trimEnd()
    // One-line <!-- comments --> (template guidance) never reach the page.
    if (/^\s*<!--.*-->\s*$/.test(line)) continue
    if (!line.trim()) {
      flushParagraph()
      flushList()
      continue
    }
    const heading = line.match(/^(#{2,4})\s+(.*)$/)
    if (heading) {
      flushParagraph()
      flushList()
      children.push({ ...base, type: 'heading', tag: `h${heading[1].length}`, children: inline(heading[2]) })
      continue
    }
    const isBullet = bullet.test(line)
    const isNumbered = numbered.test(line)
    if (isBullet || isNumbered) {
      flushParagraph()
      if (items.length && ordered !== isNumbered) flushList()
      ordered = isNumbered
      items.push(line.replace(isNumbered ? numbered : bullet, ''))
      continue
    }
    flushList()
    paragraph.push(line.trim())
  }
  flushParagraph()
  flushList()
  return { root: { ...base, type: 'root', children } }
}

// ── Field mapping ─────────────────────────────────────────────────────────────────────────
/** "2025-10", "2025-10-01" or a Date (YAML) to an ISO string; empty means ongoing. */
function iso(value, where) {
  if (value == null || value === '') return null
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString()
  const match = String(value).match(/^(\d{4})-(\d{2})(?:-(\d{2}))?$/)
  if (!match) throw new Error(`${where}: "${String(value)}" should be YYYY-MM or YYYY-MM-DD`)
  return new Date(Date.UTC(+match[1], +match[2] - 1, +(match[3] ?? 1))).toISOString()
}

const list = (value) => (Array.isArray(value) ? value : value == null ? [] : [value])
const rows = (items, map) => list(items).map((x) => ({ id: rid(), ...map(x) }))

function canvasFrom(data, current) {
  const canvas = structuredClone(
    current ?? {
      journey: [],
      decisions: [],
      comparison: { beforeTitle: null, afterTitle: null, before: [], after: [], beforeImage: null, afterImage: null },
    },
  )
  if ('journey' in data)
    canvas.journey = rows(data.journey, (j) => ({
      stage: j.stage,
      userDoes: j.they ?? null,
      pain: j.hurts ?? null,
      fix: j.fix ?? null,
    }))
  if ('decisions' in data)
    canvas.decisions = rows(data.decisions, (d) => ({
      question: d.question,
      chosen: d.chosen,
      why: d.why ?? null,
      options: rows(d.options, (t) => ({ text: String(t) })),
    }))
  if ('compare' in data) {
    const c = data.compare ?? {}
    canvas.comparison = {
      ...canvas.comparison,
      beforeTitle: c.beforeTitle ?? null,
      afterTitle: c.afterTitle ?? null,
      before: rows(c.before, (t) => ({ text: String(t) })),
      after: rows(c.after, (t) => ({ text: String(t) })),
    }
  }
  return canvas
}

const CANVAS_KEYS = ['journey', 'decisions', 'compare']

// ── Builders ──────────────────────────────────────────────────────────────────────────────
function applyProject(doc, data, body, techDoc, file) {
  const set = (key, value) => {
    doc[key] = value
  }
  for (const key of ['title', 'summary', 'role', 'team', 'kind', 'employer', 'demoStatus', 'confidentiality'])
    if (key in data) set(key, data[key] ?? null)
  if ('platforms' in data) set('platforms', list(data.platforms).map((p) => String(p).toLowerCase()))
  if ('tech' in data) set('tech', list(data.tech).map(techDoc))
  if ('start' in data || 'end' in data)
    set('period', {
      start: 'start' in data ? iso(data.start, `${file}: start`) : (doc.period?.start ?? null),
      end: 'end' in data ? iso(data.end, `${file}: end`) : (doc.period?.end ?? null),
    })
  if ('links' in data) {
    // Only the links the file lists change; the rest stay as they are in the admin.
    const l = data.links ?? {}
    const links = { store: [], repo: null, live: null, video: null, demoAdmin: false, ...doc.links }
    if ('store' in l) links.store = rows(l.store, (s) => ({ store: s.store ?? 'other', url: s.url }))
    for (const key of ['repo', 'live', 'video']) if (key in l) links[key] = l[key] ?? null
    if ('demoAdmin' in l) links.demoAdmin = Boolean(l.demoAdmin)
    set('links', links)
  }
  if ('profiles' in data) set('profiles', list(data.profiles))
  if ('metrics' in data) set('metrics', rows(data.metrics, (m) => ({ label: m.label, value: String(m.value) })))
  if (CANVAS_KEYS.some((k) => k in data)) set('canvas', canvasFrom(data, doc.canvas))
  if ('highlights' in data || 'order' in data || 'featured' in data) {
    const overrides = structuredClone(doc.overrides ?? [])
    const profiles = new Set([
      ...Object.keys(data.highlights ?? {}),
      ...Object.keys(data.order ?? {}),
      ...list(data.featured),
    ])
    for (const profile of profiles) {
      let row = overrides.find((o) => o.profile === profile)
      if (!row) {
        row = { id: rid(), profile, title: null, summary: null, order: null, featured: false, highlights: [] }
        overrides.push(row)
      }
      if (data.highlights?.[profile]) row.highlights = rows(data.highlights[profile], (t) => ({ text: String(t) }))
      if (data.order?.[profile] != null) row.order = data.order[profile]
      if (list(data.featured).includes(profile)) row.featured = true
    }
    set('overrides', overrides)
  }
  if (body) set('body', markdownToLexical(body))
}

function applyPost(doc, data, body, file) {
  for (const key of ['title', 'type', 'site', 'subject', 'series'])
    if (key in data) doc[key] = data[key] ?? null
  if ('profiles' in data) doc.profiles = list(data.profiles)
  if ('tags' in data) doc.tags = list(data.tags).map(String)
  if ('date' in data) doc.publishedAt = iso(data.date, `${file}: date`)
  if ('youtube' in data) doc.youtubeUrl = data.youtube ?? null
  if ('references' in data) doc.references = rows(data.references, (r) => ({ title: r.title, url: r.url }))
  if (CANVAS_KEYS.some((k) => k in data)) doc.canvas = canvasFrom(data, doc.canvas)
  if (body) doc.body = markdownToLexical(body)
}

/** Which fields a file set, for the reference's per-field marks. */
const fieldsOf = (data, body) => [
  ...Object.keys(data).filter((k) => !['dummy', 'slug', 'site'].includes(k)),
  ...(body ? ['body'] : []),
]

function mark(doc, data, body, isNew) {
  const dummy = data.dummy !== false
  doc._seed = true
  if (isNew) {
    doc._dummy = dummy
    doc._notInAdmin = !dummy
  } else {
    doc._fileFields = fieldsOf(data, body)
    doc._fileDummy = dummy
  }
}

/** The production snapshot plus everything in `contentDir`. Never mutates its argument. */
export function withContent(production, contentDir) {
  const s = structuredClone(production)
  const c = s.collections
  let nextId = 9001
  const stamp = () => ({ id: nextId++, updatedAt: now, createdAt: now, _status: 'published' })

  const techDoc = (name) => {
    let t = c.tech.find((x) => x.name.toLowerCase() === String(name).toLowerCase())
    if (!t) {
      t = { id: nextId++, name: String(name), kind: 'tool', _seed: true, updatedAt: now, createdAt: now }
      c.tech.push(t)
    }
    return t
  }

  // Projects (case studies).
  for (const { data, body, file } of mdFiles(path.join(contentDir, 'projects'))) {
    const slug = data.slug ?? path.basename(file, '.md')
    let doc = c.projects.find((p) => p.slug === slug)
    const isNew = !doc
    if (isNew) {
      doc = {
        ...stamp(),
        slug,
        title: slug,
        summary: null,
        body: null,
        role: null,
        team: null,
        period: { start: null, end: null },
        platforms: [],
        tech: [],
        links: { store: [], repo: null, live: null, video: null, demoAdmin: false },
        demoStatus: 'private',
        confidentiality: 'public',
        kind: 'personal',
        employer: null,
        metrics: [],
        media: [],
        canvas: canvasFrom({}, null),
        resume: [],
        architecture: { nodes: [], edges: [] },
        profiles: [],
        overrides: [],
      }
      c.projects.push(doc)
    }
    applyProject(doc, data, body, techDoc, file)
    mark(doc, data, body, isNew)
  }

  // Posts (teardowns, proposals, articles, brand posts).
  for (const { data, body, file } of mdFiles(path.join(contentDir, 'posts'))) {
    const slug = data.slug ?? path.basename(file, '.md')
    const site = data.site ?? 'personal'
    let doc = c.posts.find((p) => p.slug === slug && p.site === site)
    const isNew = !doc
    if (isNew) {
      doc = {
        ...stamp(),
        slug,
        title: slug,
        site,
        type: 'essay',
        body: null,
        profiles: [],
        tags: [],
        cover: null,
        youtubeUrl: null,
        references: [],
        subject: null,
        series: null,
        canvas: canvasFrom({}, null),
        // Undated posts stay undated, so they never jump to the top of a list.
        publishedAt: null,
      }
      c.posts.push(doc)
    }
    applyPost(doc, data, body, file)
    mark(doc, data, body, isNew)
  }

  // Testimonials: one file, a list.
  const testimonialsFile = path.join(contentDir, 'testimonials.md')
  if (existsSync(testimonialsFile)) {
    const { data } = readContentFile(testimonialsFile)
    for (const t of list(data.testimonials)) {
      const project = t.project ? c.projects.find((p) => p.slug === t.project)?.id ?? null : null
      c.testimonials.push({
        ...stamp(),
        quote: t.quote,
        name: t.name,
        role: t.role ?? null,
        company: t.company ?? null,
        project,
        // Shown only with consent recorded, as on the site.
        consentConfirmed: t.consent === true,
        _seed: true,
        _dummy: t.dummy ?? data.dummy !== false,
        _notInAdmin: (t.dummy ?? data.dummy) === false,
      })
    }
  }

  // Freelance profile words: who it's for, process, principles, FAQ.
  const freelanceFile = path.join(contentDir, 'freelance.md')
  if (existsSync(freelanceFile)) {
    const { data } = readContentFile(freelanceFile)
    const words = {}
    if ('audience' in data) words.audience = rows(data.audience, (t) => ({ text: String(t) }))
    if ('process' in data)
      words.engagement = rows(data.process, (x) => ({
        title: x.step,
        when: x.when ?? null,
        summary: x.summary ?? null,
        youGet: rows(x.youGet, (t) => ({ text: String(t) })),
        yourPart: x.yourPart ?? null,
      }))
    if ('principles' in data)
      words.principles = rows(data.principles, (x) => ({ title: x.title, text: x.text ?? null }))
    if ('faq' in data) words.faq = rows(data.faq, (x) => ({ question: x.question, answer: x.answer }))
    s.globals.profiles = {
      ...s.globals.profiles,
      freelance: { ...s.globals.profiles.freelance, ...words },
      _seed: true,
      _fileFields: Object.keys(words),
      _fileDummy: data.dummy !== false,
    }
  }

  // The top of each site's home page.
  const heroFile = path.join(contentDir, 'heroes.md')
  if (existsSync(heroFile)) {
    const { data } = readContentFile(heroFile)
    const profiles = { ...s.globals.profiles }
    for (const [key, hero] of Object.entries(data)) {
      if (key === 'dummy' || typeof hero !== 'object' || !profiles[key]) continue
      profiles[key] = {
        ...profiles[key],
        hero: {
          status: hero.status ?? null,
          headline: hero.headline ?? null,
          text: hero.text ?? null,
          badges: rows(hero.badges, (b) => ({ label: b.label, tone: b.tone ?? 'plain', icon: b.icon ?? null })),
          talkTitle: hero.talkTitle ?? null,
          talkText: hero.talkText ?? null,
        },
      }
    }
    s.globals.profiles = { ...profiles, _seed: true }
  }

  return s
}
