'use client'

import { cn } from '@mosaic/web'
import { useState } from 'react'
import type { CardPost } from '../lib/view'
import { PostGrid } from './PostGrid'

// Every post, filterable by format, like the Tech Stack tabs.
export function PostWall({
  formats,
  posts,
}: {
  formats: { type: CardPost['type']; label: string }[]
  posts: CardPost[]
}) {
  const [selected, setSelected] = useState<CardPost['type'] | 'all'>('all')
  const shown = selected === 'all' ? posts : posts.filter((p) => p.type === selected)
  const tabs = [{ type: 'all' as const, label: 'All' }, ...formats]
  return (
    <div className="w-full">
      {formats.length > 1 && (
        <div
          role="group"
          aria-label="Filter by format"
          className="flex w-full flex-wrap items-center gap-1 border-b-2 border-dashed border-border p-4"
        >
          {tabs.map((tab) => (
            <button
              key={tab.type}
              type="button"
              aria-pressed={tab.type === selected}
              onClick={() => setSelected(tab.type)}
              className={cn(
                'cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-primary',
                tab.type === selected
                  ? 'border-dashed border-border bg-background'
                  : 'border-transparent text-foreground/80 hover:text-foreground',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}
      <div id="wall" aria-live="polite">
        <PostGrid posts={shown} />
      </div>
    </div>
  )
}
