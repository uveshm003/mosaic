// Writes guide/content-reference.md: every piece of content on the site, page by page, with
// dummy content marked. Reads a snapshot (the preview one by default), so rerun after any
// content change:  node content-reference.mjs <snapshot.json> <out.md>
import { readFileSync, writeFileSync } from 'node:fs'

const [file, out] = process.argv.slice(2)
const s = JSON.parse(readFileSync(file, 'utf8'))
const c = s.collections
const g = s.globals
const lines = []
const w = (...l) => lines.push(...l)
const DUMMY = ' **[DUMMY]**'
const tag = (d) => (d?._seed ? DUMMY : '')
const live = (d) => d._status !== 'draft'
const month = (iso) =>
  iso ? new Date(iso).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }) : 'now'

/** Plain paragraphs from a Lexical rich-text value; headings become "### ". */
function plain(value) {
  const out = []
  for (const node of value?.root?.children ?? []) {
    const t = (node.children ?? []).map((x) => x.text ?? '').join('')
    if (!t) continue
    out.push(node.type === 'heading' ? `**${t}**` : t)
  }
  return out
}
const quote = (value) => plain(value).map((t) => `> ${t}`)
const highlights = (p, profile) =>
  (p.overrides ?? []).find((o) => o.profile === profile)?.highlights?.map((h) => h.text) ?? []

w(
  '# Content reference',
  '',
  `Everything on the site, page by page. Generated from \`${file.split('/').slice(-1)[0]}\` on ${new Date().toISOString().slice(0, 10)} by \`guide/preview/content-reference.mjs\`. Regenerate with \`bash guide/preview/preview.sh\`.`,
  '',
  `Items marked${DUMMY} are placeholders from \`guide/preview/dummy.mjs\`. They show only in the local preview; production builds refuse them. Replace each with your own content in the admin (\`pnpm cms:prod\`), then delete it from \`dummy.mjs\`.`,
  '',
  'Real content lives in Payload (Neon Postgres). Text that is written into the page code, not the admin, is marked *(in code)*.',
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
w('', '**About:**', '', ...quote(me.about), '')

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
const inProfile = (profile) =>
  c.projects
    .filter((p) => live(p) && p.profiles?.includes(profile))
    .sort((a, b) => {
      const oa = a.overrides?.find((o) => o.profile === profile)?.order ?? 99
      const ob = b.overrides?.find((o) => o.profile === profile)?.order ?? 99
      return oa - ob
    })
function projectBlock(p, profile) {
  w(`#### ${p.title}${tag(p)}`, '')
  if (p.summary) w(p.summary, '')
  const facts = [
    p.role && `Role: ${p.role}`,
    p.team && `Team: ${p.team}`,
    `Kind: ${p.kind}`,
    `Demo status: ${p.demoStatus}`,
    p.platforms?.length && `Platforms: ${p.platforms.join(', ')}`,
    p.period?.start && `Period: ${month(p.period.start)} – ${month(p.period.end)}`,
    p.tech?.length && `Tech: ${p.tech.map((t) => (typeof t === 'object' ? t.name : t)).join(', ')}`,
  ].filter(Boolean)
  w(...facts.map((f) => `- ${f}`))
  const hl = highlights(p, profile)
  if (hl.length) w(`- Highlights here: ${hl.join(' · ')}`)
  if (p.metrics?.length) w(`- Metrics: ${p.metrics.map((m) => `${m.label}: ${m.value}`).join(' · ')}`)
  w('')
}

w('## Flutter (`/flutter`, `/flutter/lab`, `/flutter/<project>`)', '')
w('### Selected work (each opens a case study)', '')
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
w('### Writing (latest three personal posts)', '')
const writing = personal
  .filter((x) => x.publishedAt)
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
  .slice(0, 3)
if (!writing.length) w('(none: the section is hidden)')
for (const x of writing) w(`- ${x.title} (${month(x.publishedAt)})${tag(x)}`)
w(
  '',
  '### Lab (`/flutter/lab`)',
  '',
  '- Demo lab: four Flutter web demos *(in code: `demos/flutter`)*: Animation lab, Device dashboard, State visualiser, Hot reload.',
  '- Playground: Flutter’s counter app in the browser *(in code)*.',
  '- Terminal: answers from your name, about, projects, skills, experience and links.',
  '',
)

// ── Product ───────────────────────────────────────────────────────────────────────────────
w('## Product (`/product`)', '')
w(
  '- Memo header *(in code)*: To "Product teams, and engineering teams that care about product"; Re "How I decide what to build".',
  '- Headline *(in code)*: "Product judgement, with the engineering to ship it."',
  '',
  '### Case studies',
  '',
)
for (const p of inProfile('product')) {
  projectBlock(p, 'product')
  const cv = p.canvas ?? {}
  if (cv.journey?.length) w(`- Journey: ${cv.journey.map((j) => j.stage).join(' → ')}`)
  for (const d of cv.decisions ?? []) w(`- Decision: ${d.question} → ${d.chosen}`)
  if (cv.comparison?.before?.length)
    w(`- Before/after: ${cv.comparison.beforeTitle ?? 'Before'} vs ${cv.comparison.afterTitle ?? 'After'}`)
  if (cv.journey?.length || cv.decisions?.length || cv.comparison?.before?.length) w('')
}
const productPosts = personal.filter((x) => x.profiles?.includes('product'))
for (const [type, label] of [
  ['teardown', 'Teardowns'],
  ['improvement-proposal', 'Proposals'],
]) {
  w(`### ${label}`, '')
  const list = productPosts.filter((x) => x.type === type)
  if (!list.length) w('(none)', '')
  for (const x of list) {
    w(`#### ${x.title}${tag(x)}`, '', `About: ${x.subject ?? '(no subject)'} · ${month(x.publishedAt)}`, '')
    w(...quote(x.body), '')
  }
}

// ── Freelance ─────────────────────────────────────────────────────────────────────────────
const fl = g.profiles.freelance ?? {}
const flTag = g.profiles._seed ? DUMMY : ''
w('## Freelance (`/freelance`)', '')
w(`### Who it’s for${(fl.audience ?? []).length ? flTag : ''}`, '')
w(...((fl.audience ?? []).map((a) => `- ${a.text}`) || []), (fl.audience ?? []).length ? '' : '(none)', '')
w('### Services', '')
const groupLabel = { build: 'Build something new', fix: 'Fix or improve what exists', embed: 'Work inside your team' }
for (const [key, label] of Object.entries(groupLabel)) {
  const list = c.services.filter((x) => live(x) && x.group === key).sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
  if (!list.length) continue
  w(`**${label}**`, '')
  for (const x of list) w(`- **${x.title}**${tag(x)}: ${x.summary ?? ''}`)
  w('')
}
w(`### Principles${(fl.principles ?? []).length ? flTag : ''}`, '')
for (const x of fl.principles ?? []) w(`- **${x.title}:** ${x.text ?? ''}`)
if (!(fl.principles ?? []).length) w('(none: the section is hidden)')
w('', `### Process${(fl.engagement ?? []).length ? flTag : ''}`, '')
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
w('### Kind words (testimonials)', '')
const quotes = c.testimonials.filter((t) => live(t) && t.consentConfirmed)
if (!quotes.length) w('(none: the section is hidden)')
for (const t of quotes) w(`- “${t.quote}” — ${t.name}, ${[t.role, t.company].filter(Boolean).join(', ')}${tag(t)}`)
w('', `### FAQ${(fl.faq ?? []).length ? flTag : ''}`, '')
for (const x of fl.faq ?? []) w(`- **${x.question}** ${x.answer}`)
if (!(fl.faq ?? []).length) w('(none: the section is hidden)')
w(
  '',
  '- Hero *(in code)*: "From a sketch on a napkin to an app people use."; contact: "Send me the napkin sketch."',
  '',
)

// ── Full-stack ────────────────────────────────────────────────────────────────────────────
w('## Full-stack (`/fullstack`)', '')
w(`- Headline *(in code)*: "${me.name}, building systems end to end."`)
w(`- Demo admin: ${g.profiles.fullstack?.demoAdminUrl ?? '(not set: the card is hidden)'}`, '')
for (const p of inProfile('fullstack')) {
  projectBlock(p, 'fullstack')
  const a = p.architecture
  if (a?.nodes?.length) w(`- Architecture: ${a.nodes.map((nd) => nd.label).join(', ')}`, '')
}

// ── Brand ─────────────────────────────────────────────────────────────────────────────────
const brand = c.posts.filter((x) => live(x) && x.site === 'brand')
w(`## Brand & Marketing (\`/brand/\`, noindex)`, '')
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
  for (const x of list) {
    const meta = [month(x.publishedAt), x.subject && `about ${x.subject}`, x.series && `series: ${x.series}`]
    w(`#### ${x.title}${tag(x)}`, '', meta.filter(Boolean).join(' · '), '')
    w(...quote(x.body), '')
  }
}

// ── Education ─────────────────────────────────────────────────────────────────────────────
w('## Education (resume)', '')
for (const e of c.education)
  w(`- ${e.degree}, ${e.field}, ${e.institution} (${month(e.period?.start)} – ${month(e.period?.end)})${tag(e)}`)
w('')

writeFileSync(out, lines.join('\n'))
console.log(`Content reference: ${out}`)
