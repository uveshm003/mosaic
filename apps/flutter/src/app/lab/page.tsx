import { isEnabled } from '@mosaic/web/content'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PlaygroundFrame } from '../../components/PlaygroundFrame'
import { demos } from '../../lib/lab'
import { pageMetadata } from '../../lib/seo'

const caption =
  'Pick a widget, change it and watch the Dart update. Then copy the code, or edit it and run it here.'

export function generateMetadata(): Metadata {
  return pageMetadata({ title: 'Flutter Lab', description: caption, path: '/lab' })
}

export default function Lab() {
  if (!isEnabled('flutter')) notFound()
  return (
    <main id="main" className="column text-[15.5px] leading-relaxed">
      <h1 className="pt-9 text-[27px] leading-tight font-semibold tracking-tight text-foreground sm:pt-12 sm:text-[33px]">
        Flutter Lab
      </h1>
      <p className="mt-1.5 mb-6 max-w-[60ch] text-[16.5px] text-pretty">{caption}</p>

      {/* Wider than the column on a wide window: the playground shows three panels side by side. */}
      <section
        aria-label="Playground"
        className="relative left-1/2 w-[min(100vw-2.5rem,76rem)] -translate-x-1/2"
      >
        <PlaygroundFrame />
      </section>

      <section aria-labelledby="demos-title" className="pt-12 pb-6.5">
        <h2
          id="demos-title"
          className="mb-3.5 text-lg font-semibold tracking-tight text-foreground"
        >
          Finished demos
        </h2>
        <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2">
          {demos.map((demo) => (
            <li key={demo.slug}>
              <Link
                href={`/lab/${demo.slug}`}
                className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/posters/${demo.slug}.webp`}
                  alt=""
                  width={1024}
                  height={768}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-lg border border-border"
                />
                <h3 className="mt-3 text-[16.5px] font-semibold text-foreground group-hover:text-primary">
                  {demo.title}
                </h3>
                <p>{demo.blurb}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
