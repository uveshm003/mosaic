import { ArrowUpRight, FileText } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '../cn'
import { GitHubIcon, LinkedInIcon } from './brand-icons'

export interface SocialRowProps {
  github?: string | null
  linkedin?: string | null
  /** The site's own resume page. */
  resume?: string | null
}

const cell =
  'group flex h-10 items-center justify-between gap-2 border-r-2 border-b-2 border-dashed border-border px-3 transition-colors hover:bg-muted/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary md:h-16'

function Label({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <>
      <span className="flex items-center gap-2.5">
        {icon}
        <span className="text-xs font-medium">{children}</span>
      </span>
      <ArrowUpRight className="size-3 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  )
}

/** GitHub, LinkedIn and Resume (where the site has one) as one row of cells. */
export function SocialRow({ github, linkedin, resume }: SocialRowProps) {
  const count = [github, linkedin, resume].filter(Boolean).length
  if (count === 0) return null
  return (
    <div className="w-full overflow-hidden border-t-2 border-dashed border-border">
      {/* As many columns as links, so a site without a resume leaves no empty cell. */}
      <div
        className={cn(
          '-mr-[2px] -mb-[2px] grid',
          count === 3 ? 'grid-cols-2 md:grid-cols-3' : count === 2 ? 'grid-cols-2' : 'grid-cols-1',
        )}
      >
        {github && (
          <a href={github} target="_blank" rel="noopener noreferrer" className={cell}>
            <Label icon={<GitHubIcon className="size-4" />}>GitHub</Label>
          </a>
        )}
        {linkedin && (
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className={cell}>
            <Label icon={<LinkedInIcon className="size-4" />}>LinkedIn</Label>
          </a>
        )}
        {resume && (
          <Link href={resume} className={cn(cell, count === 3 && 'col-span-2 md:col-span-1')}>
            <Label icon={<FileText className="size-4" strokeWidth={1.75} />}>Resume</Label>
          </Link>
        )}
      </div>
    </div>
  )
}
