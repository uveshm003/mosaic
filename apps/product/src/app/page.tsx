import { isEnabled } from '@mosaic/web/content'
import { OnePage } from '@mosaic/web/views'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { pageMetadata } from '../lib/seo'
import { site } from '../lib/site'

export function generateMetadata(): Metadata {
  return pageMetadata({ title: null, path: '/' })
}

export default function Home() {
  if (!isEnabled(site.key)) notFound()
  return <OnePage site={site} />
}
