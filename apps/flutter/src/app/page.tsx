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
        <h2 id="lab-title" className="mb-2 text-lg font-semibold tracking-tight text-foreground">
          Flutter Lab
        </h2>
        <p>
          A Flutter playground in the browser. Change layouts, components, themes, animations and
          state, copy the code or edit and run it. There is also a device dashboard and a small
          game.
        </p>
        <Link
          href="/lab"
          className="mt-3.5 inline-block rounded-[7px] border border-border px-4.5 py-2 font-semibold text-foreground hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Open the lab
        </Link>
      </section>
    </OnePage>
  )
}
