import { rootMetadata, siteViewport } from '@mosaic/web/site'
import { SiteShell } from '@mosaic/web/views'
import type { ReactNode } from 'react'
import { fontVariables } from '../lib/fonts'
import { nav, site } from '../lib/site'
import './globals.css'

export const metadata = rootMetadata(site)
export const viewport = siteViewport

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <SiteShell site={site} nav={nav} fontClass={fontVariables}>
      {children}
    </SiteShell>
  )
}
