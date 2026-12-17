// Writes guide/content-reference.md: every piece of content on the site, page by page, in full,
// with each item marked by where it comes from. Reads the preview snapshot, so rerun after any
// content change:  node content-reference.mjs <snapshot.json> <out.md>
//
//   (no mark)            real content, in the admin
//   [DUMMY]              placeholder from a file in guide/content/ (front matter `dummy: true`)
//   [NOT IN ADMIN YET]   your own words in a file in guide/content/, still to be entered
import { readFileSync, writeFileSync } from 'node:fs'

const [file, out] = process.argv.slice(2)
const s = JSON.parse(readFileSync(file, 'utf8'))
const c = s.collections
const g = s.globals
const lines = []
const w = (...l) => lines.push(...l)

const DUMMY = ' **[DUMMY]**'
const DRAFT = ' **[NOT IN ADMIN YET]**'
/** The mark for a whole document. */
const tag = (d) => (d?._dummy ? DUMMY : d?._notInAdmin ? DRAFT : '')
/** The mark for one field of a real document that a file overrides. */
const ftag = (d, ...fields) =>
  !d?._dummy && !d?._notInAdmin && fields.some((f) => d?._fileFields?.includes(f))
    ? d._fileDummy
      ? DUMMY
      : DRAFT
    : ''
const live = (d) => d._status !== 'draft'
const month = (iso) =>
  iso ? new Date(iso).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }) : 'now'

/** Lexical rich text back to Markdown-ish lines. */
function markdown(value) {
  const out = []
  const inline = (nodes) =>
    (nodes ?? [])
      .map((n) => {
        if (n.type === 'link') return `[${inline(n.children)}](${n.fields?.url ?? n.url ?? ''})`
        const t = n.text ?? inline(n.children)
        const f = typeof n.format === 'number' ? n.format : 0
        return f & 1 ? `**${t}**` : f & 2 ? `*${t}*` : f & 16 ? `\`${t}\`` : t
      })
      .join('')
  for (const node of value?.root?.children ?? []) {
    if (node.type === 'heading') out.push(`**${inline(node.children)}**`, '')
    else if (node.type === 'list')
      out.push(
        ...node.children.map((li, i) =>
          node.listType === 'number' ? `${i + 1}. ${inline(li.children)}` : `- ${inline(li.children)}`,
        ),
        '',
      )
    else {
      const t = inline(node.children)
      if (t) out.push(t, '')
    }
  }
  return out
}
const quoteBlock = (value) => markdown(value).map((l) => (l ? `> ${l}` : '>'))

const highlights = (p, profile) =>
  (p.overrides ?? []).find((o) => o.profile === profile)?.highlights?.map((h) => h.text) ?? []

function canvasBlock(d) {
  const cv = d.canvas ?? {}
  const mark = ftag(d, 'journey', 'decisions', 'compare')
  if (cv.journey?.length) {
    w(`**Journey**${mark}`, '', '| Stage | They | It hurts | The fix |', '|---|---|---|---|')
    for (const j of cv.journey) w(`| ${j.stage} | ${j.userDoes ?? ''} | ${j.pain ?? ''} | ${j.fix ?? ''} |`)
    w('')
  }
  if (cv.decisions?.length) {
    w(`**Decisions**${mark}`, '')
    for (const x of cv.decisions)
      w(`- ${x.question} Options: ${(x.options ?? []).map((o) => o.text).join(' / ')}. Chosen: **${x.chosen}**. ${x.why ?? ''}`)
    w('')
  }
  const cmp = cv.comparison
  if (cmp?.before?.length || cmp?.after?.length) {
    w(`**Before and after**${mark}`, '')
    w(`- ${cmp.beforeTitle ?? 'Before'}: ${(cmp.before ?? []).map((x) => x.text).join(' · ')}`)
    w(`- ${cmp.afterTitle ?? 'After'}: ${(cmp.after ?? []).map((x) => x.text).join(' · ')}`, '')
  }
}

const shownIn = new Map()
const profileName = { flutter: 'Flutter', product: 'Product', freelance: 'Freelance', fullstack: 'Full-stack' }

function projectBlock(p, profile) {
  w(`#### ${p.title}${tag(p)}`, '')
  // A project on several portfolios is written out once; later ones show what differs.
  const first = shownIn.get(p.slug)
  if (first) {
    w(`Full details under ${profileName[first]} above.`, '')
    const hl = highlights(p, profile)
    if (hl.length) w(`- **Highlights here:**${ftag(p, 'highlights')}`, ...hl.map((h) => `  - ${h}`), '')
    return
  }
  shownIn.set(p.slug, profile)
  if (p.summary) w(`${p.summary}${ftag(p, 'summary')}`, '')
  const row = (label, value, ...fields) => value && w(`- **${label}:** ${value}${ftag(p, ...fields)}`)
  row('Slug', `\`${p.slug}\``)
  row('Kind', p.kind, 'kind')
  row('Employer', p.employer, 'employer')
  row('Role', p.role, 'role')
  row('Team', p.team, 'team')
  row('Period', p.period?.start && `${month(p.period.start)} – ${month(p.period.end)}`, 'start', 'end')
  row('Platforms', p.platforms?.join(', '), 'platforms')
  row('Tech', p.tech?.map((t) => (typeof t === 'object' ? t.name : t)).join(', '), 'tech')
  row('Demo status', p.demoStatus, 'demoStatus')
  const links = Object.entries(p.links ?? {}).filter(([k, v]) => v && k !== 'store' && k !== 'demoAdmin')
  row('Links', links.map(([k, v]) => `${k}: ${v}`).join(' · '), 'links')
  row('Also on', p.profiles?.filter((x) => x !== profile).join(', '), 'profiles')
  const hl = highlights(p, profile)
  if (hl.length) w(`- **Highlights here:**${ftag(p, 'highlights')}`, ...hl.map((h) => `  - ${h}`))
  if (p.metrics?.length)
    w(`- **Metrics:**${ftag(p, 'metrics')}`, ...p.metrics.map((m) => `  - ${m.label}: ${m.value}`))
  w('')
  canvasBlock(p)
  const body = quoteBlock(p.body)
  if (body.length) w(`**Write-up**${ftag(p, 'body')}`, '', ...body, '')
  else w('**Write-up:** (none yet)', '')
}

const inProfile = (profile) =>
  c.projects
    .filter((p) => live(p) && p.profiles?.includes(profile))
    .sort((a, b) => {
      const oa = a.overrides?.find((o) => o.profile === profile)?.order ?? 99
      const ob = b.overrides?.find((o) => o.profile === profile)?.order ?? 99
      return oa - ob
    })

function postBlock(x) {
  w(`#### ${x.title}${tag(x)}`, '')
  const meta = [
    `\`${x.slug}\``,
    month(x.publishedAt),
    x.subject && `about ${x.subject}`,
    x.series && `series: ${x.series}`,
    x.tags?.length && `tags: ${x.tags.join(', ')}`,
  ]
  w(meta.filter(Boolean).join(' · '), '')
  canvasBlock(x)
  if (x.references?.length) w('**References**', '', ...x.references.map((r) => `- ${r.title} (${r.url})`), '')
  const body = quoteBlock(x.body)
  if (body.length) w(`**Text**${ftag(x, 'body')}`, '', ...body, '')
}

// ── Header ────────────────────────────────────────────────────────────────────────────────
const count = (pred) => [...c.projects, ...c.posts, ...c.testimonials].filter(pred).length
w(
  '# Content reference',
  '',
  `Everything on the site, page by page and in full. Generated on ${new Date().toISOString().slice(0, 10)} from the preview snapshot by \`guide/preview/content-reference.mjs\`; regenerate with \`bash guide/preview/preview.sh\`.`,
  '',
  '| Mark | Meaning |',
  '|---|---|',
  '| (none) | Real content, in the admin |',
  '| **[DUMMY]** | Placeholder from a file in `guide/content/`; shows only in the local preview |',
  '| **[NOT IN ADMIN YET]** | Your own words in a file in `guide/content/`, still to be entered in the admin |',
  '',
  `On real documents, a mark after a field means a file overrides just that field. Text written into the page code, not the admin, is marked *(in code)*. To add or replace content, copy a template from \`guide/templates/\` into \`guide/content/\`.`,
  '',
  `Totals: ${count((d) => d._dummy)} dummy documents, ${count((d) => d._notInAdmin)} not in the admin yet, ${[...c.projects, ...c.posts].filter((d) => d._fileFields?.length).length} real documents with dummy or new fields.`,
  '',
)

// ── Person ────────────────────────────────────────────────────────────────────────────────
const me = g.person
w('## You (shared by every page)', '')
w(`- **Name:** ${me.name}`)
for (const [i, hl] of (me.headlines ?? []).entries())
  w(`- **Headline ${i + 1}:** ${hl.text}${i === 0 ? ' (the role line)' : ' (the availability line)'}`)
w(`- **Location:** ${me.location ?? '(none)'}`)
w(`- **Contact links:** ${(me.contactLinks ?? []).map((l) => `${l.label} (${l.url})`).join(' · ')}`)
w('', '**About**', '', ...quoteBlock(me.about), '')

w('## Profiles', '', '| Profile | Live | Title | Tagline |', '|---|---|---|---|')
for (const key of ['root', 'flutter', 'product', 'freelance', 'fullstack']) {
  const p = g.profiles[key] ?? {}
  w(`| ${key} | ${p.enabled ? 'yes' : 'no'} | ${p.title ?? ''} | ${p.tagline ?? ''} |`)
}
w('')

// ── Hub ───────────────────────────────────────────────────────────────────────────────────
w(
  '## Hub (`/`)',
  '',
  '- Name, headline, the root tagline and the availability line; buttons: Email me, GitHub.',
  '- Portfolio cards: each portfolio’s tagline, plus a contents line *(in code)*: Flutter "Case studies, demo lab, writing"; Product "Case studies, teardowns, proposals"; Freelance "Services, selected work, contact"; Full-stack "Systems, architecture, demo admin"; Brand & Marketing "Brand strategy, positioning and campaign analysis" / "Essays, brand analyses, campaign concepts".',
  '- About (the About text above) with Based in, Availability and Email.',
  '- Terminal ("Prefer a terminal?") and Contact (your contact links).',
  '',
)

// ── Flutter ───────────────────────────────────────────────────────────────────────────────
w('## Flutter (`/flutter`, `/flutter/lab`, `/flutter/<slug>`)', '', '### Selected work (each opens a case study)', '')
for (const p of inProfile('flutter')) projectBlock(p, 'flutter')

const inVariant = (variants, v) => !variants?.length || variants.includes(v)
w('### Experience', '')
for (const e of [...c.experience].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))) {
  if (!inVariant(e.variants, 'flutter')) continue
  w(`#### ${e.title}, ${e.employer}${e.employerDetail ? ` (${e.employerDetail})` : ''}${tag(e)}`, '')
  w(`${month(e.period?.start)} – ${month(e.period?.end)} · ${e.location ?? ''}`, '')
  for (const h of e.highlights ?? []) if (inVariant(h.variants, 'flutter')) w(`- ${h.text}`)
  w('')
}

w('### Skills & stack (Flutter variant)', '')
const groups = new Map()
for (const sk of [...c.skills].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))) {
  if (!inVariant(sk.variants, 'flutter')) continue
  groups.set(sk.category, [...(groups.get(sk.category) ?? []), sk.name])
}
for (const [cat, names] of groups) w(`- **${cat}:** ${names.join(', ')}`)
w('')

const personal = c.posts.filter((x) => live(x) && x.site === 'personal')
w('### Writing (the latest three personal posts of any profile; not linked yet)', '')
const writing = personal
  .filter((x) => x.publishedAt)
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
  .slice(0, 3)
if (!writing.length) w('(none: the section is hidden)', '')
for (const x of writing) postBlock(x)
w(
  '### Lab (`/flutter/lab`)',
  '',
  '- Demo lab: four Flutter web demos *(in code: `demos/flutter`)*: Animation lab, Device dashboard, State visualiser, Hot reload.',
  '- Playground: Flutter’s counter app in the browser *(in code)*.',
  '- Terminal: answers from your name, about, projects, skills, experience and links.',
  '',
)

// ── Product ───────────────────────────────────────────────────────────────────────────────
w(
  '## Product (`/product`, `/product/<kind>/<slug>`)',
  '',
  '- Memo header *(in code)*: To "Product teams, and engineering teams that care about product"; Re "How I decide what to build".',
  '- Headline *(in code)*: "Product judgement, with the engineering to ship it."',
  '',
  '### Case studies',
  '',
)
for (const p of inProfile('product')) projectBlock(p, 'product')
const productPosts = personal.filter((x) => x.profiles?.includes('product'))
for (const [type, label] of [
  ['teardown', 'Teardowns'],
  ['improvement-proposal', 'Proposals'],
]) {
  w(`### ${label}`, '')
  const list = productPosts.filter((x) => x.type === type)
  if (!list.length) w('(none)', '')
  for (const x of list) postBlock(x)
}

// ── Freelance ─────────────────────────────────────────────────────────────────────────────
const fl = g.profiles.freelance ?? {}
const flTag = (field) =>
  g.profiles._fileFields?.includes(field) ? (g.profiles._fileDummy ? DUMMY : DRAFT) : ''
w(
  '## Freelance (`/freelance`, `/freelance/<slug>`)',
  '',
  '- Hero *(in code)*: "From a sketch on a napkin to an app people use."; contact: "Send me the napkin sketch."',
  '',
)
w(`### Who it’s for${flTag('audience')}`, '')
w(...(fl.audience ?? []).map((a) => `- ${a.text}`), (fl.audience ?? []).length ? '' : '(none: hidden)', '')
w('### Services', '')
const groupLabel = { build: 'Build something new', fix: 'Fix or improve what exists', embed: 'Work inside your team' }
for (const [key, label] of Object.entries(groupLabel)) {
  const list = c.services
    .filter((x) => live(x) && x.group === key)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
  if (!list.length) continue
  w(`**${label}**`, '')
  for (const x of list) w(`- **${x.title}**${tag(x)}: ${x.summary ?? ''}`)
  w('')
}
w(`### Principles${flTag('principles')}`, '')
for (const x of fl.principles ?? []) w(`- **${x.title}:** ${x.text ?? ''}`)
if (!(fl.principles ?? []).length) w('(none: the section is hidden)')
w('', `### Process${flTag('engagement')}`, '')
for (const [i, x] of (fl.engagement ?? []).entries()) {
  w(`${i + 1}. **${x.title}** (${x.when ?? ''}): ${x.summary ?? ''}`)
  if (x.youGet?.length) w(`   - You get: ${x.youGet.map((y) => y.text).join('; ')}`)
  if (x.yourPart) w(`   - Your part: ${x.yourPart}`)
}
if (!(fl.engagement ?? []).length) w('(none: the section is hidden)')
w('', '### Work', '')
const flWork = inProfile('freelance')
if (!flWork.length) w('(none: the section is hidden)', '')
for (const p of flWork) projectBlock(p, 'freelance')
w('### Freelance writing (standalone site)', '')
for (const x of personal.filter((p) => p.profiles?.includes('freelance'))) postBlock(x)
w('### Kind words (testimonials)', '')
const quotes = c.testimonials.filter((t) => live(t) && t.consentConfirmed)
if (!quotes.length) w('(none: the section is hidden)')
for (const t of quotes) {
  const project = t.project ? c.projects.find((p) => p.id === t.project)?.title : null
  w(`- “${t.quote}” — ${t.name}, ${[t.role, t.company].filter(Boolean).join(', ')}${project ? ` (on ${project})` : ''}${tag(t)}`)
}
w('', `### FAQ${flTag('faq')}`, '')
for (const x of fl.faq ?? []) w(`- **${x.question}** ${x.answer}`)
if (!(fl.faq ?? []).length) w('(none: the section is hidden)')
w('')

// ── Full-stack ────────────────────────────────────────────────────────────────────────────
w('## Full-stack (`/fullstack`, `/fullstack/<slug>`)', '')
w(`- Headline *(in code)*: "${me.name}, building systems end to end."`)
w(`- Demo admin: ${g.profiles.fullstack?.demoAdminUrl ?? '(not set: the card is hidden)'}`, '')
for (const p of inProfile('fullstack')) {
  const a = p.architecture
  projectBlock(p, 'fullstack')
  if (a?.nodes?.length) w(`**Architecture** (set in the admin): ${a.nodes.map((nd) => nd.label).join(', ')}`, '')
}

w('### Full-stack writing (standalone site)', '')
for (const x of personal.filter((p) => p.profiles?.includes('fullstack'))) postBlock(x)

// ── Brand ─────────────────────────────────────────────────────────────────────────────────
const brand = c.posts.filter((x) => live(x) && x.site === 'brand')
w('## Brand & Marketing (`/brand/`, noindex)', '')
w(`- Brand name: ${g.brandSettings?.name ?? '(none)'} (working name)`)
w('- Headline *(in code)*: "Brands are promises, kept in public."', '')
const typeName = {
  essay: 'Essays',
  'brand-breakdown': 'Brand analyses',
  'campaign-concept': 'Campaign concepts',
  'book-notes': 'Book notes',
  'research-note': 'Research notes',
  video: 'Videos',
}
for (const [type, label] of Object.entries(typeName)) {
  const list = brand.filter((x) => x.type === type)
  w(`### ${label}`, '')
  if (!list.length) w('(none)', '')
  for (const x of list) postBlock(x)
}

// ── Education ─────────────────────────────────────────────────────────────────────────────
w('## Education (resume)', '')
for (const e of c.education)
  w(`- ${e.degree}, ${e.field}, ${e.institution} (${month(e.period?.start)} – ${month(e.period?.end)})${tag(e)}`)
w('')

writeFileSync(out, lines.join('\n'))
console.log(`Content reference: ${out}`)
