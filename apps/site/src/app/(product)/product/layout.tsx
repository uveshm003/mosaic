import '@mosaic/tokens/product.css'
import { themeClass } from '@mosaic/tokens'
import type { ReactNode } from 'react'
import { CrossLinks } from '../../../components/CrossLinks'
import { SiteBar } from '../../../components/SiteBar'

// Product experience: memo pages with a canvas underneath.
export default function ProductLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${themeClass.product} min-h-screen bg-bg font-body text-fg antialiased selection:bg-highlight selection:text-highlight-fg`}
    >
      <SiteBar current="product" />
      {children}
      <footer className="mx-auto max-w-5xl border-t border-line px-5 py-8">
        <CrossLinks current="product" className="text-sm text-muted" />
      </footer>
    </div>
  )
}
