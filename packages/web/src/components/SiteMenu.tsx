'use client'

import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useId, useState } from 'react'
import { cn } from '../cn'

const link =
  'text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

/** The header's links: in a row, or behind a Menu button on a phone. */
export function SiteMenu({ links }: { links: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false)
  const panel = useId()

  useEffect(() => {
    if (!open) return
    function close(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])

  if (links.length === 0) return null
  const Icon = open ? X : Menu
  return (
    <>
      <ul className="hidden gap-5 sm:flex">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={link}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panel}
        onClick={() => setOpen(!open)}
        className={cn(link, 'flex cursor-pointer items-center gap-1.5 rounded-md py-1.5 sm:hidden')}
      >
        <Icon className="size-4" aria-hidden />
        Menu
      </button>
      <ul
        id={panel}
        className={cn(
          'absolute inset-x-0 top-full border-b border-border bg-background px-5 pb-3 sm:hidden',
          !open && 'hidden',
        )}
      >
        {links.map((l) => (
          <li key={l.href} className="border-t border-border first:border-0">
            <Link
              href={l.href}
              onClick={() => setOpen(false)}
              className={cn(link, 'block py-3 text-base text-foreground')}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
