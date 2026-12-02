import '@mosaic/tokens/freelance.css'
import { themeClass } from '@mosaic/tokens'
import type { ReactNode } from 'react'
import { CrossLinks } from '../../../components/CrossLinks'
import { SiteBar } from '../../../components/SiteBar'

// Freelance experience: a friendly blueprint for founders and small teams.
export default function FreelanceLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${themeClass.freelance} min-h-screen bg-bg font-body text-fg antialiased selection:bg-accent selection:text-accent-fg`}
    >
      <SiteBar current="freelance" />
      {children}
      <footer className="mx-auto max-w-6xl border-t border-line px-5 py-8 sm:px-8">
        <CrossLinks current="freelance" className="text-sm text-muted" />
      </footer>
    </div>
  )
}
