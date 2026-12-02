import '@mosaic/tokens/flutter.css'
import { themeClass } from '@mosaic/tokens'
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google'
import type { ReactNode } from 'react'
import { CrossLinks } from '../../../components/CrossLinks'

// Archivo's width axis gives the wide headlines; Plex keeps body and code in one family.
const display = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-display-family',
})
const body = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body-family',
})
const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono-family',
})

// Flutter experience: playful developer portfolio, moved from the root (2026-10-31).
export default function FlutterLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${themeClass.flutter} ${display.variable} ${body.variable} ${mono.variable} relative min-h-screen bg-bg font-body text-fg antialiased selection:bg-accent selection:text-accent-fg`}
    >
      {children}
      <footer className="relative z-10 mx-auto max-w-7xl px-6 pb-10 lg:px-12">
        <CrossLinks current="flutter" className="pt-6 text-sm text-muted" />
      </footer>
    </div>
  )
}
