// Dummy content for a local preview, layered on top of the production snapshot so every
// section of every page has something in it. Nothing here is real: every document is marked
// `_seed: true`, which a production build refuses (packages/content/src/snapshot/guard.ts),
// so it can't reach the live site even by accident. Replace each piece with your own words
// in the admin; guide/content-reference.md lists what is real and what is dummy.

const now = '2026-12-03T00:00:00.000Z'
const base = { format: '', indent: 0, version: 1, direction: 'ltr' }
const text = (t) => ({ type: 'text', text: t, format: 0, style: '', mode: 'normal', detail: 0, version: 1 })
const p = (t) => ({ ...base, type: 'paragraph', textFormat: 0, textStyle: '', children: [text(t)] })
const h = (t) => ({ ...base, type: 'heading', tag: 'h2', children: [text(t)] })
const doc = (...items) => ({
  root: { ...base, type: 'root', children: items.map((i) => (typeof i === 'string' ? p(i) : i)) },
})
let n = 0
const id = () => `dummy${String(++n).padStart(20, '0')}`
const emptyCanvas = () => ({
  journey: [],
  decisions: [],
  comparison: {
    beforeTitle: null,
    afterTitle: null,
    before: [],
    after: [],
    beforeImage: null,
    afterImage: null,
  },
})
const stamp = { _seed: true, updatedAt: now, createdAt: now, _status: 'published' }

// ── Freelance: who it's for, the process, principles and FAQ ───────────────────────────────
const freelanceWords = {
  audience: [
    'Founders with an idea and no tech team yet',
    'Startups that need a mobile app in weeks, not quarters',
    'Small businesses moving off spreadsheets',
    'Teams with an app nobody wants to touch',
  ].map((t) => ({ id: id(), text: t })),
  engagement: [
    [
      'Talk',
      'Week 0',
      'A 30-minute call about what you are building, who it is for and what done looks like.',
      ['A short written summary of the call', 'An honest answer on whether I am the right fit'],
      'Bring the idea, any sketches, and the one thing that must work on day one.',
    ],
    [
      'Plan',
      'Week 1',
      'I turn the call into a scope: screens, data, integrations, and what we leave for later.',
      ['A fixed scope and price', 'A clickable flow of the main screens', 'A week-by-week plan'],
      'Review the plan and say no to anything that is not essential.',
    ],
    [
      'Build',
      'Weeks 2 to 8',
      'Short cycles with a working build every week, on your phone, not in a slide deck.',
      ['A weekly demo build', 'A shared board you can read at any time', 'Code in your repository'],
      'Use the weekly build and tell me what feels wrong.',
    ],
    [
      'Launch',
      'Release week',
      'Store listings, release builds, crash reporting and analytics, then the release itself.',
      ['Play Store and App Store releases', 'A handover call and written notes'],
      'Own the store accounts and the final go-ahead.',
    ],
    [
      'Support',
      'After launch',
      'Thirty days of fixes included, then an optional monthly plan for updates and new features.',
      ['Bug fixes for 30 days', 'A monthly plan if you want one'],
      'Report issues with a screenshot and the phone model.',
    ],
  ].map(([title, when, summary, youGet, yourPart]) => ({
    id: id(),
    title,
    when,
    summary,
    youGet: youGet.map((t) => ({ id: id(), text: t })),
    yourPart,
  })),
  principles: [
    ['You own everything', 'The code, the accounts and the designs are yours from the first commit.'],
    ['Working builds, not status reports', 'Every week ends with something you can install and try.'],
    ['Fixed scope, honest estimates', 'If the scope changes, the price and the date change with it, in writing.'],
    ['Boring tech where it counts', 'Proven tools for payments, auth and data; new ideas where they help users.'],
  ].map(([title, t]) => ({ id: id(), title, text: t })),
  faq: [
    ['How much does an app cost?', 'Most first versions land between a small MVP and a full product. The plan in week 1 gives you a fixed price before any build starts.'],
    ['How long does it take?', 'A focused first version usually takes six to eight weeks from the plan to the store.'],
    ['Will you sign an NDA?', 'Yes, before the first call if you like.'],
    ['Can you work on an existing app?', 'Yes. I start with a short audit so we both know what we are dealing with.'],
    ['What happens after launch?', 'Thirty days of fixes are included. After that there is an optional monthly plan.'],
  ].map(([question, answer]) => ({ id: id(), question, answer })),
}

// ── Freelance: client work (fictional) ─────────────────────────────────────────────────────
function freelanceProject(template, tech, fields) {
  const { techNames, problem, built, changed, highlights, ...rest } = fields
  return {
    ...template,
    ...rest,
    tech: tech.filter((t) => techNames.includes(t.name)),
    body: doc(
      h('The problem'),
      problem,
      h('What I built'),
      built,
      h('What changed'),
      changed,
    ),
    team: null,
    employer: null,
    kind: 'freelance',
    confidentiality: 'public',
    demoStatus: 'private',
    links: { store: [], repo: null, live: null, video: null, demoAdmin: false },
    media: [],
    canvas: emptyCanvas(),
    architecture: template.architecture ? { ...template.architecture, nodes: [], edges: [] } : null,
    resume: [],
    profiles: ['freelance'],
    overrides: [
      {
        id: id(),
        profile: 'freelance',
        title: null,
        summary: null,
        order: null,
        featured: true,
        highlights: highlights.map((t) => ({ id: id(), text: t })),
      },
    ],
    ...stamp,
  }
}

// ── Product: teardowns and proposals (fictional companies) ─────────────────────────────────
function productPost(fields) {
  return {
    site: 'personal',
    profiles: ['product'],
    tags: [],
    cover: null,
    youtubeUrl: null,
    references: [],
    series: null,
    canvas: emptyCanvas(),
    ...fields,
    ...stamp,
  }
}

const teardownCanvas = {
  journey: [
    ['Open', 'Opens the app at lunch', 'A splash screen and an offer pop-up first', 'Go straight to the last restaurant'],
    ['Choose', 'Scrolls for something familiar', 'Forty near-identical cards', 'A row of usual orders'],
    ['Pay', 'Pays with UPI', 'Two extra screens for a coupon', 'Apply the best coupon on its own'],
    ['Wait', 'Watches the map', null, 'One honest arrival time'],
  ].map(([stage, userDoes, pain, fix]) => ({ id: id(), stage, userDoes, pain, fix })),
  decisions: [
    {
      id: id(),
      question: 'Where should a returning user land?',
      chosen: 'Their usual orders',
      why: 'Most lunch orders repeat. Showing them first saves the scroll.',
      options: [
        { id: id(), text: 'The full restaurant feed' },
        { id: id(), text: 'Their usual orders' },
      ],
    },
  ],
  comparison: {
    beforeTitle: 'Today',
    afterTitle: 'Proposed',
    before: ['Offer pop-up on open', 'Coupon hunt at checkout', 'Arrival time that jumps'].map((t) => ({ id: id(), text: t })),
    after: ['Usual orders first', 'Best coupon applied', 'One honest arrival time'].map((t) => ({ id: id(), text: t })),
    beforeImage: null,
    afterImage: null,
  },
}

// ── Brand posts (fictional brands) ─────────────────────────────────────────────────────────
function brandPost(fields) {
  return {
    site: 'brand',
    profiles: [],
    tags: [],
    cover: null,
    youtubeUrl: null,
    references: [],
    subject: null,
    series: null,
    canvas: emptyCanvas(),
    ...fields,
    ...stamp,
  }
}

/** The production snapshot plus dummy content. Never mutates its argument. */
export function withDummy(production) {
  const s = structuredClone(production)
  const c = s.collections
  let nextId = 9001
  const template = c.projects.find((x) => x.slug === 'quickserve') ?? c.projects[0]

  // Freelance profile words. The global is marked seed, so a production build refuses it.
  s.globals.profiles = {
    ...s.globals.profiles,
    freelance: { ...s.globals.profiles.freelance, ...freelanceWords },
    _seed: true,
  }

  const clinic = freelanceProject(template, c.tech, {
    techNames: ['Flutter', 'Dart', 'Firebase', 'Razorpay', 'Next.js'],
    id: nextId++,
    title: 'Clinic booking app',
    slug: 'dummy-clinic-booking',
    summary: 'A Flutter app for a chain of clinics: book a slot, pay ahead and get a reminder, with a small admin for the front desk.',
    role: 'Designed and built the app and the admin',
    period: { start: '2026-03-01T00:00:00.000Z', end: '2026-05-01T00:00:00.000Z' },
    platforms: ['android', 'ios'],
    metrics: [
      { id: id(), label: 'Missed appointments', value: '-40%' },
      { id: id(), label: 'Time to first release', value: '7 weeks' },
    ],
    highlights: ['Booking in three taps', 'UPI payment before the visit', 'Reminders the day before'],
    problem: 'Patients booked by phone, the front desk kept a paper register, and about one in five people missed their slot.',
    built: 'A Flutter app for booking and paying ahead, reminders by push and SMS, and a small web admin where the front desk sees the day at a glance.',
    changed: 'Missed appointments dropped, and the front desk stopped spending mornings on the phone.',
  })
  const stock = freelanceProject(template, c.tech, {
    techNames: ['Flutter', 'Dart', 'Spring Boot', 'Java', 'MySQL'],
    id: nextId++,
    title: 'Stock dashboard for a distributor',
    slug: 'dummy-stock-dashboard',
    summary: 'A web dashboard and a warehouse scanner app that replaced three spreadsheets for a regional distributor.',
    role: 'Built the dashboard, the API and the scanner app',
    period: { start: '2025-11-01T00:00:00.000Z', end: '2026-01-15T00:00:00.000Z' },
    platforms: ['android', 'web'],
    metrics: [{ id: id(), label: 'Stock counts', value: 'Daily, not monthly' }],
    highlights: ['Barcode scanning on cheap Android phones', 'Live stock across two warehouses', 'One source of truth'],
    problem: 'Stock lived in three spreadsheets that never agreed, so orders were promised for items that were not there.',
    built: 'A barcode scanner app for the warehouse, an API, and a dashboard showing live stock per warehouse.',
    changed: 'Counts happen daily, and sales see what is actually on the shelf.',
  })
  c.projects.push(clinic, stock)

  // Testimonials: placeholder names, so nobody mistakes them for real quotes.
  c.testimonials.push(
    ...[
      ['The weekly builds meant we never had a surprise. We knew exactly where the app was every Friday.', 'Client name', 'Founder', 'Placeholder Co.', clinic.id],
      ['He found the problem in our old app in the first week and fixed it before we had finished explaining it.', 'Client name', 'Operations lead', 'Placeholder Co.', stock.id],
      ['Clear scope, a fixed price, and a release on the date he gave us.', 'Client name', 'Product manager', 'Placeholder Co.', null],
    ].map(([quote, name, role, company, project]) => ({
      id: nextId++,
      quote,
      name,
      role,
      company,
      project,
      consentConfirmed: true,
      ...stamp,
    })),
  )

  // Product: two teardowns and two proposals, about fictional companies.
  c.posts.push(
    productPost({
      id: nextId++,
      title: 'Why lunch orders take six taps too many',
      slug: 'dummy-lunch-orders',
      type: 'teardown',
      subject: 'Tiffinly (a fictional food app)',
      publishedAt: '2026-11-20T00:00:00.000Z',
      canvas: teardownCanvas,
      body: doc(
        'A walk through a lunchtime order, screen by screen, to see where returning users lose time.',
        h('Where it hurts'),
        'The app treats every visit as a first visit. Most people order the same three things.',
        h('What I would change'),
        'Lead with usual orders, apply the best coupon automatically, and show one arrival time that does not jump.',
      ),
    }),
    productPost({
      id: nextId++,
      title: 'The onboarding that asks for everything',
      slug: 'dummy-onboarding',
      type: 'teardown',
      subject: 'Kitebank (a fictional fintech app)',
      publishedAt: '2026-10-12T00:00:00.000Z',
      body: doc(
        'Eleven screens before a user sees their balance. Which ones earn their place?',
        h('What the screens ask'),
        'Name, phone, OTP, PAN, address, photo, income, goals, notifications, contacts and a referral code.',
        h('What could wait'),
        'Goals, contacts and the referral code can move to after the first balance check.',
      ),
    }),
    productPost({
      id: nextId++,
      title: 'Offline-first search for a field-service app',
      slug: 'dummy-offline-search',
      type: 'improvement-proposal',
      subject: 'Fieldkit (a fictional field-service app)',
      publishedAt: '2026-09-05T00:00:00.000Z',
      body: doc(
        'Technicians lose signal in basements, and the app stops finding customers. A proposal for search that works offline.',
        h('The proposal'),
        'Keep the last 30 days of jobs and customers on the device, search them locally, and sync when the signal returns.',
      ),
    }),
    productPost({
      id: nextId++,
      title: 'One cart for two kinds of order',
      slug: 'dummy-one-cart',
      type: 'improvement-proposal',
      subject: 'Basketbay (a fictional grocery app)',
      publishedAt: '2026-08-18T00:00:00.000Z',
      body: doc(
        'Quick delivery and scheduled delivery use two separate carts, so people build their order twice.',
        h('The proposal'),
        'One cart that splits itself at checkout, with each item tagged by how fast it can arrive.',
      ),
    }),
  )

  // Flutter: writing. The Flutter page lists the latest three personal posts of any profile,
  // so these are dated after the Product posts above.
  c.posts.push(
    ...[
      ['Shipping one Flutter codebase to Android, iOS and Windows', 'dummy-one-codebase', '2026-11-30T00:00:00.000Z'],
      ['BLE in Flutter without losing your mind', 'dummy-ble-flutter', '2026-11-25T00:00:00.000Z'],
      ['What 30% faster local queries took', 'dummy-faster-queries', '2026-11-22T00:00:00.000Z'],
    ].map(([title, slug, publishedAt]) => ({
      id: nextId++,
      title,
      slug,
      site: 'personal',
      type: 'essay',
      profiles: ['flutter'],
      tags: ['flutter'],
      cover: null,
      youtubeUrl: null,
      references: [],
      subject: null,
      series: null,
      canvas: emptyCanvas(),
      publishedAt,
      body: doc('Dummy article body. Replace with the real article.'),
      ...stamp,
    })),
  )

  // Brand: brand analyses, book notes and a research note, two of them in a series.
  c.posts.push(
    brandPost({
      id: nextId++,
      title: 'How a chai chain made waiting part of the brand',
      slug: 'dummy-chai-chain',
      type: 'brand-breakdown',
      subject: 'Kettle & Co. (a fictional brand)',
      series: 'Brands that turned a weakness into a ritual',
      publishedAt: '2026-11-28T00:00:00.000Z',
      body: doc(
        'Every outlet is slow on purpose. The brand turned the wait into the thing people talk about.',
        h('The tension'),
        'People want fast tea, and they also want a reason to stop.',
        h('The move'),
        'A visible kettle, a name called out, and a cup that arrives with a small ceremony.',
      ),
    }),
    brandPost({
      id: nextId++,
      title: 'The bike brand that sold the ride, not the bike',
      slug: 'dummy-bike-brand',
      type: 'brand-breakdown',
      subject: 'Northloop (a fictional brand)',
      series: 'Brands that turned a weakness into a ritual',
      publishedAt: '2026-11-14T00:00:00.000Z',
      body: doc(
        'Its bikes were heavier and pricier than the competition, so it stopped talking about bikes.',
        h('The move'),
        'Weekend group rides, a route library and a community that made the weight a badge.',
      ),
    }),
    brandPost({
      id: nextId++,
      title: 'Notes on a classic book about positioning',
      slug: 'dummy-positioning-notes',
      type: 'book-notes',
      publishedAt: '2026-10-20T00:00:00.000Z',
      references: [{ id: id(), title: 'Placeholder: book title and author', url: 'https://example.com/' }],
      body: doc(
        'Dummy notes. Replace with your own notes on a book you have read.',
        h('Three ideas worth keeping'),
        'Own one word. Compete where the leader cannot follow. Say what you are not.',
      ),
    }),
    brandPost({
      id: nextId++,
      title: 'What makes an app name easy to say',
      slug: 'dummy-app-names',
      type: 'research-note',
      publishedAt: '2026-09-30T00:00:00.000Z',
      references: [{ id: id(), title: 'Placeholder: source', url: 'https://example.com/' }],
      body: doc(
        'A small, informal look at fifty app names and how easily people could say them after one hearing.',
        h('What stood out'),
        'Two syllables, a hard first consonant, and no invented spelling.',
      ),
    }),
  )

  s.generatedAt = now
  return s
}
