import { isEnabled } from '@mosaic/web/content'
import { OnePage } from '@mosaic/web/views'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { pageMetadata } from '../lib/seo'
import { site } from '../lib/site'

export function generateMetadata(): Metadata {
  return pageMetadata({ title: null, path: '/' })
}

export default function Home() {
  if (!isEnabled(site.key)) notFound()
  return (
    <OnePage site={site}>
      <section id="lab" aria-labelledby="lab-title" className="py-6.5">
        <h2 id="lab-title" className="mb-3.5 text-lg font-semibold tracking-tight text-foreground">
          Flutter Lab
        </h2>
        <Link
          href="/lab"
          className="group grid overflow-hidden rounded-xl border border-border bg-card hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:grid-cols-[1.1fr_1fr]"
        >
          <span className="relative block aspect-[16/10] overflow-hidden border-border max-sm:border-b sm:aspect-auto sm:border-r">
            {['light', 'dark'].map((theme) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={theme}
                src={`/posters/playground-${theme}.webp`}
                alt=""
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 size-full object-cover object-left-top ${theme === 'dark' ? 'hidden dark:block' : 'dark:hidden'}`}
              />
            ))}
          </span>
          <span className="block p-5 sm:p-6">
            <span className="block text-[16.5px] text-pretty">
              A Flutter playground in the browser. Change layouts, components, themes, animations
              and state, then copy the code or edit and run it. There is also a device dashboard and
              a small game.
            </span>
            <span className="mt-4 inline-block rounded-[7px] bg-primary px-4.5 py-2 font-semibold text-on-primary">
              Open the Lab
            </span>
          </span>
        </Link>
      </section>
    </OnePage>
  )
}
