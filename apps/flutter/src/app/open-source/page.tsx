import { isEnabled } from '@mosaic/web/content'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import {
  allOnGitHub,
  areas,
  byArea,
  contributions,
  explained,
  prUrl,
  tidy,
} from '../../lib/open-source'
import { pageMetadata } from '../../lib/seo'

const caption =
  'My merged contributions to Flutter, Dart, Android and iOS projects. I use some of these packages in my own apps.'

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

export function generateMetadata(): Metadata {
  return pageMetadata({ title: 'Open source', description: caption, path: '/open-source' })
}

const month = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })

const nameOf = (repo: string) =>
  areas.flatMap((area) => area.repos).find((r) => r.repo === repo)?.name ?? repo

/** A title with its `code` set as code. */
function Title({ text }: { text: string }) {
  return text.split('`').map((part, i) =>
    i % 2 === 1 ? (
      <code key={i} className="text-[0.92em]">
        {part}
      </code>
    ) : (
      part
    ),
  )
}

export default async function OpenSource() {
  if (!isEnabled('flutter')) notFound()
  const sections = byArea(await contributions())
  return (
    <main id="main" className="column text-[15.5px] leading-relaxed">
      <h1 className="pt-9 text-[27px] leading-tight font-semibold tracking-tight text-foreground sm:pt-12 sm:text-[33px]">
        Open source
      </h1>
      <p className="mt-1.5 max-w-[60ch] text-[16.5px] text-pretty">{caption}</p>
      <a
        href={allOnGitHub}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-4 inline-flex gap-2 rounded-[7px] border border-border px-3.5 py-1.5 font-semibold text-foreground hover:border-primary ${focus}`}
      >
        See them on GitHub
        <span aria-hidden className="text-muted-foreground">
          ↗
        </span>
      </a>

      <section aria-labelledby="explained-title" className="pt-10">
        <h2
          id="explained-title"
          className="mb-3.5 text-lg font-semibold tracking-tight text-foreground"
        >
          A few fixes explained
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {explained.map((fix) => (
            <li
              key={prUrl(fix)}
              className="flex flex-col rounded-xl border border-border bg-card p-5"
            >
              <h3 className="text-[17px] font-semibold text-foreground">{nameOf(fix.repo)}</h3>
              <p className="mt-2 text-pretty">{fix.problem}</p>
              <p className="mt-2 mb-4 text-pretty text-foreground">{fix.fix}</p>
              <a
                href={prUrl(fix)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Pull request ${String(fix.number)}, ${nameOf(fix.repo)}`}
                className={`mt-auto self-start text-sm text-primary underline underline-offset-4 ${focus}`}
              >
                Pull request #{fix.number}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="all-title" className="pt-10 pb-6.5">
        <h2 id="all-title" className="text-lg font-semibold tracking-tight text-foreground">
          All contributions
        </h2>
        {sections.map((section) => (
          <div key={section.title} className="mt-5 rounded-xl border border-border bg-card">
            <h3 className="border-b border-border px-5 py-3.5 text-[16.5px] font-semibold text-foreground">
              {section.title}
            </h3>
            <ul className="divide-y divide-border px-5">
              {section.repos.map((repo) => (
                <li key={repo.repo} className="gap-x-6 py-4 sm:grid sm:grid-cols-[190px_1fr]">
                  <div className="mb-2 sm:mb-0">
                    <a
                      href={`https://github.com/${repo.repo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`font-semibold text-foreground hover:text-primary ${focus}`}
                    >
                      {repo.name}
                    </a>
                    {repo.about && (
                      <p className="text-sm text-pretty text-muted-foreground">{repo.about}</p>
                    )}
                  </div>
                  <ul className="space-y-1.5">
                    {repo.merged.map((c) => (
                      <li key={c.number} className="flex items-baseline justify-between gap-4">
                        <a
                          href={prUrl(c)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`min-w-0 [overflow-wrap:anywhere] hover:text-primary hover:underline hover:underline-offset-4 ${focus}`}
                        >
                          <Title text={tidy(c.title)} />
                        </a>
                        <time
                          dateTime={c.merged}
                          className="shrink-0 text-[13.5px] text-muted-foreground"
                        >
                          {month(c.merged)}
                        </time>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </main>
  )
}
