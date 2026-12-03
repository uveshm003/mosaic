import '@mosaic/tokens/root.css'
import { themeClass } from '@mosaic/tokens'
import type { ReactNode } from 'react'

// Root experience: playful and interactive, developer-portfolio layout (design interview, 2026-10-31).
export default function RootExperienceLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${themeClass.root} relative min-h-screen bg-bg font-body text-fg antialiased selection:bg-accent selection:text-accent-fg`}
    >
      {children}
    </div>
  )
}
