import { Geist_Mono } from 'next/font/google'

// Body text is the system UI font; labels, badges and numbers use Geist Mono (the kit's
// font-mono reads --font-geist-mono).
const mono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-geist-mono',
})

export const fontVariables = mono.variable
