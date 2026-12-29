import { rootMetadata, siteViewport } from '@mosaic/web/site'
import { OnePageShell } from '@mosaic/web/views'
import type { ReactNode } from 'react'
import { fontVariables } from '../lib/fonts'
import { site } from '../lib/site'
import './globals.css'

export const metadata = rootMetadata(site)
export const viewport = siteViewport

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <OnePageShell site={site} fontClass={fontVariables}>
      {children}
    </OnePageShell>
  )
}
