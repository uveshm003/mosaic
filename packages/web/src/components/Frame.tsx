import type { ReactNode } from 'react'

/** The centred column with dashed rails that every page sits in. */
export function Frame({ children }: { children: ReactNode }) {
  return (
    <main
      id="main"
      className="mx-auto min-h-screen w-full max-w-4xl border-x-2 border-dashed border-border bg-background"
    >
      {children}
    </main>
  )
}

/** A dashed line across the whole window, at this point in the column. */
export function Rule() {
  return (
    <div aria-hidden data-rule className="pointer-events-none relative z-30 h-0 w-full shrink-0">
      <div className="absolute top-0 left-1/2 w-screen max-w-none -translate-x-1/2 border-t-2 border-dashed border-border" />
    </div>
  )
}

/** The hatched band between two sections, ruled above and below. */
export function Hatch() {
  return (
    <div className="relative w-full">
      <Rule />
      <div aria-hidden className="hatch h-8 w-full overflow-hidden" />
      <Rule />
    </div>
  )
}

/** Hidden until focused: lets keyboard users jump past the nav. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only z-50 rounded-md bg-foreground px-3 py-2 text-xs font-medium text-background focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      Skip to content
    </a>
  )
}
