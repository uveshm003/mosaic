import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Serif } from 'next/font/google'

// One type family for every portfolio (2026-12-03): Archivo for headlines, IBM Plex for body,
// code and the occasional editorial line. The brand app loads the same four.
const display = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-display-family' })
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
const serif = IBM_Plex_Serif({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-serif-family',
})

export const fontVariables = [display, body, mono, serif].map((f) => f.variable).join(' ')
