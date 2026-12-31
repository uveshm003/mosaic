import { isEnabled } from '@mosaic/web/content'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { DemoRunner } from '../../../components/DemoRunner'
import { demos, demoSrc } from '../../../lib/lab'
import { pageMetadata } from '../../../lib/seo'

interface Props {
  params: Promise<{ slug: string }>
}

const link =
  'inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

export function generateStaticParams() {
  return demos.map(({ slug }) => ({ slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const demo = demos.find((d) => d.slug === slug)
  if (!demo || !isEnabled('flutter')) return {}
  return pageMetadata({
    title: `${demo.title} · Lab`,
    description: demo.blurb,
    path: `/lab/${slug}`,
  })
}

export default async function DemoPage({ params }: Props) {
  if (!isEnabled('flutter')) notFound()
  const { slug } = await params
  const demo = demos.find((d) => d.slug === slug)
  if (!demo) notFound()

  return (
    <main id="main" className="column pb-6.5 text-[15.5px] leading-relaxed">
      <p className="pt-9 sm:pt-12">
        <Link href="/lab" className={link}>
          <ArrowLeft className="size-4" aria-hidden />
          Flutter Lab
        </Link>
      </p>
      <h1 className="mt-3 text-[27px] leading-tight font-semibold tracking-tight text-foreground sm:text-[33px]">
        {demo.title}
      </h1>
      <p className="mt-1.5 max-w-[60ch] text-[16.5px] text-pretty">{demo.blurb}</p>
      <div className="mt-4 mb-5 flex flex-wrap items-center justify-between gap-3">
        <ul className="flex flex-wrap gap-1.5">
          {demo.shows.map((s) => (
            <li
              key={s}
              className="rounded-[5px] border border-border bg-muted px-2 text-sm leading-6"
            >
              {s}
            </li>
          ))}
        </ul>
        <a href={demoSrc(demo.slug)} className={link}>
          <ExternalLink className="size-4" aria-hidden />
          Open full screen
        </a>
      </div>
      <DemoRunner
        title={demo.title}
        src={demoSrc(demo.slug)}
        poster={`/posters/${demo.slug}.webp`}
      />
    </main>
  )
}
