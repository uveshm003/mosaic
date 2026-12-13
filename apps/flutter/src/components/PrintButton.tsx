'use client'

import { Download } from 'lucide-react'

// The browser's own "Save as PDF", from a page whose print styles show only the resume.
export function PrintButton({ file }: { file: string }) {
  function print() {
    // The browser offers the document title as the PDF's file name.
    const title = document.title
    document.title = file.replace(/\.pdf$/, '')
    window.print()
    document.title = title
  }
  return (
    <button
      type="button"
      onClick={print}
      className="inline-flex items-center gap-2 rounded-md border border-border bg-background/80 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-muted/60 focus-visible:outline-2 focus-visible:outline-primary print:hidden"
    >
      <Download className="size-3.5" aria-hidden />
      Download CV
    </button>
  )
}
