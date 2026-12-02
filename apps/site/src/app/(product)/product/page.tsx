import type { Metadata } from 'next'
import { pageMetadata } from '../../../lib/seo'
import Link from 'next/link'
import { BeforeAfter } from '../../../components/product/BeforeAfter'
import { DecisionLog } from '../../../components/product/DecisionLog'
import { JourneyMap } from '../../../components/product/JourneyMap'
import { WorkIndex } from '../../../components/product/WorkIndex'
import { formatMonth, isEnabled, person, profile, productWork } from '../../../lib/content'
import { productHref, strip, toCard } from '../../../lib/product'

export function generateMetadata(): Metadata {
  if (!isEnabled('product')) return {}
  const seo = profile('product')
  return pageMetadata({
    title: seo.title ? strip(seo.title) : 'Product',
    description: seo.tagline,
    path: '/product',
    image: 'product',
  })
}

function Heading({ id, children }: { id: string; children: string }) {
  return (
    <h2
      id={id}
      className="font-display text-[clamp(1.9rem,4vw,2.8rem)] leading-tight font-extrabold tracking-[-0.02em]"
    >
      {children}
    </h2>
  )
}

// The Product profile, written like a memo: what I'd tell a product team, with the
// canvas work underneath.
export default function Product() {
  if (!isEnabled('product')) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-24">
        <h1 className="font-display text-4xl font-extrabold">Product</h1>
        <p className="mt-4 text-muted">This page is being built.</p>
      </main>
    )
  }

  const me = person()
  const name = strip(me.name ?? '')
  const work = productWork()
  const counts = {
    'case-study': work.filter((w) => w.kind === 'case-study').length,
    teardown: work.filter((w) => w.kind === 'teardown').length,
    proposal: work.filter((w) => w.kind === 'proposal').length,
  }
  const withJourney = work.find((w) => w.canvas?.journey.length)
  const withComparison =
    work.find((w) => w.canvas?.comparison && w !== withJourney) ??
    work.find((w) => w.canvas?.comparison)
  const decisions = work
    .flatMap((w) =>
      (w.canvas?.decisions ?? []).map((d) => ({
        ...d,
        from: { title: strip(w.title), href: productHref(w) },
      })),
    )
    // The same question can come up in more than one piece of work; show it once.
    .filter((d, i, all) => all.findIndex((x) => x.question === d.question) === i)
    .slice(0, 4)
  const email = me.contactLinks?.find((l) => l.url.startsWith('mailto:'))
  const latest = work[0]?.date ?? null
  const tldr = (
    [
      [
        counts['case-study'],
        'case studies',
        'Products I worked on: the problem, the calls I made, and what changed.',
      ],
      [
        counts.teardown,
        'teardowns',
        'Other companies’ apps, taken apart to see where they lose people.',
      ],
      [counts.proposal, 'proposals', 'Changes I’d make to existing products, and why.'],
    ] as const
  )
    // A kind with nothing published yet isn't announced.
    .filter(([count]) => count > 0)
    .map(([count, noun, text]) => [`${String(count)} ${noun}`, text] as const)

  return (
    <main>
      {/* The memo header. */}
      <section className="mx-auto max-w-5xl px-5 pt-14 pb-16 sm:pt-20">
        <dl className="grid max-w-xl grid-cols-[4.5rem_1fr] gap-y-1.5 border-y border-fg py-4 font-mono text-sm">
          <dt className="text-muted">To</dt>
          <dd>Product teams, and engineering teams that care about product</dd>
          <dt className="text-muted">From</dt>
          <dd>{name}</dd>
          <dt className="text-muted">Re</dt>
          <dd>How I decide what to build</dd>
          {latest && (
            <>
              <dt className="text-muted">Updated</dt>
              <dd>{formatMonth(latest)}</dd>
            </>
          )}
        </dl>
        <h1 className="mt-10 max-w-4xl font-display text-[clamp(2.4rem,5.5vw,4.4rem)] leading-[0.98] font-extrabold tracking-[-0.03em]">
          Product judgement, with the <span className="marker">engineering</span> to ship it.
        </h1>
        {profile('product').tagline && (
          <p className="mt-6 max-w-2xl text-xl text-muted">{profile('product').tagline}</p>
        )}
        {/* With one kind of work published, the count says nothing the list below doesn't. */}
        {tldr.length > 1 && (
          <ol className="mt-12 grid gap-4 sm:grid-cols-3">
            {tldr.map(([title, text], i) => (
              <li key={title} className="rounded-md border border-line bg-surface p-5">
                <p className="font-mono text-xs text-accent">TL;DR {i + 1}</p>
                <p className="mt-2 font-display text-2xl font-bold">{title}</p>
                <p className="mt-1 text-sm text-muted">{text}</p>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section aria-labelledby="work" className="mx-auto max-w-5xl px-5 py-14">
        <Heading id="work">The work</Heading>
        <p className="mt-2 mb-6 text-muted">
          Case studies, teardowns and proposals, newest first. The canvases below come from them.
        </p>
        <WorkIndex cards={work.map(toCard)} />
      </section>

      {withJourney?.canvas && (
        <section aria-labelledby="journey" className="mx-auto max-w-5xl px-5 py-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <Heading id="journey">Start from the journey</Heading>
              <p className="mt-2 text-muted">
                From{' '}
                <Link
                  href={productHref(withJourney)}
                  className="underline decoration-accent underline-offset-4"
                >
                  {strip(withJourney.title)}
                </Link>
                . Scrub through it.
              </p>
            </div>
          </div>
          <JourneyMap journey={withJourney.canvas.journey} />
        </section>
      )}

      {decisions.length > 0 && (
        <section aria-labelledby="decisions" className="mx-auto max-w-5xl px-5 py-14">
          <Heading id="decisions">The calls that mattered</Heading>
          <p className="mt-2 mb-6 text-muted">What was on the table, what I chose, and why.</p>
          <DecisionLog decisions={decisions} source />
        </section>
      )}

      {withComparison?.canvas?.comparison && (
        <section aria-labelledby="compare" className="mx-auto max-w-5xl px-5 py-14">
          <Heading id="compare">Before and after</Heading>
          <p className="mt-2 mb-6 text-muted">
            From{' '}
            <Link
              href={productHref(withComparison)}
              className="underline decoration-accent underline-offset-4"
            >
              {strip(withComparison.title)}
            </Link>
            . Drag to compare.
          </p>
          <BeforeAfter comparison={withComparison.canvas.comparison} />
        </section>
      )}

      <section aria-labelledby="signoff" className="mx-auto max-w-5xl px-5 pt-10 pb-20">
        <div className="rounded-md border-2 border-dashed border-fg/30 p-8">
          <h2 id="signoff" className="font-display text-3xl font-extrabold tracking-[-0.02em]">
            Want to talk it through?
          </h2>
          <p className="mt-2 max-w-xl text-muted">
            I’m happy to walk through any of these in more depth, including the parts that didn’t
            work.
          </p>
          {email && (
            <a href={email.url} className="btn mt-5">
              {email.url.replace('mailto:', '')}
            </a>
          )}
          <p className="mt-8 font-serif text-2xl italic">— {name}</p>
        </div>
      </section>
    </main>
  )
}
