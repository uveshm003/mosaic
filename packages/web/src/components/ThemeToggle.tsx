'use client'

import { Moon, Sun } from 'lucide-react'

// The icon follows the `dark` class through CSS, so the server render already matches.
export function ThemeToggle() {
  function toggle() {
    const dark = !document.documentElement.classList.contains('dark')
    document.documentElement.classList.toggle('dark', dark)
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {
      // Private mode: the choice lasts for this page only.
    }
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark theme"
      className="flex size-8 items-center justify-center rounded-md border border-transparent transition-colors duration-300 hover:border-border hover:bg-muted/60 focus-visible:outline-2 focus-visible:outline-primary"
    >
      <Sun className="size-4 text-amber-500 dark:hidden" strokeWidth={1.75} />
      <Moon className="hidden size-4 text-neutral-200 dark:block" strokeWidth={1.75} />
    </button>
  )
}
