'use client'

import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { cn } from '../cn'
import { ThemeToggle } from './ThemeToggle'

export interface NavItem {
  href: string
  label: string
}

const isActive = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

export function Nav({ brand, items }: { brand: string; items: NavItem[] }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])

  return (
    <header>
      <nav
        aria-label="Main"
        className="rise relative mx-auto flex w-full max-w-4xl items-center justify-between border-x-2 border-dashed border-border px-4 py-3 select-none md:px-2"
      >
        <Link
          href="/"
          aria-label="Home"
          className="text-lg font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-primary sm:hidden"
        >
          {brand}
        </Link>
        <ul className="hidden items-center gap-1 sm:flex">
          {items.map((item) => {
            const active = isActive(pathname, item.href)
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-primary',
                    active
                      ? 'bg-muted text-foreground ring-1 ring-border'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
            className="flex size-8 items-center justify-center rounded-md transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary sm:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open && (
          <ul
            id="mobile-menu"
            className="absolute inset-x-4 top-full z-50 mt-2 rounded-2xl border border-border bg-card p-2 shadow-lg sm:hidden"
          >
            {items.map((item) => {
              const active = isActive(pathname, item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'block rounded-xl px-4 py-3 text-base focus-visible:outline-2 focus-visible:outline-primary',
                      active ? 'bg-muted font-medium text-foreground' : 'text-muted-foreground',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
      </nav>
    </header>
  )
}
