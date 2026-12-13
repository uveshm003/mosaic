import { cn } from '../cn'

export interface Role {
  title: string
  employer: string
  employerDetail?: string | null
  location?: string | null
  period: string
  current: boolean
  highlights: string[]
  tech?: string[]
}

const initials = (name: string) =>
  name
    .replace(/\(.*?\)/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase()

/** One role, laid out like the reference's agent cards. */
export function RoleCard({ role, className }: { role: Role; className?: string }) {
  return (
    <article className={cn('relative w-full divide-y-2 divide-dashed divide-border', className)}>
      <div className="flex w-full items-center gap-3 p-4">
        <span
          aria-hidden
          className="grid size-11 shrink-0 place-items-center rounded-lg bg-muted text-xs font-semibold tracking-tight"
        >
          {initials(role.employer)}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-medium">{role.title}</h3>
          <p className="truncate text-xs text-muted-foreground">
            {role.employer}
            {role.employerDetail ? ` · ${role.employerDetail}` : ''}
          </p>
        </div>
        <span
          className={cn(
            'shrink-0 rounded-full px-2 py-1 text-[10px] font-semibold tracking-wide uppercase',
            role.current
              ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
              : 'bg-muted text-muted-foreground',
          )}
        >
          {role.current ? 'Current' : 'Past'}
        </span>
      </div>
      <div className="w-full p-4">
        <ul className="space-y-1.5 text-sm text-muted-foreground">
          {role.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <span
                aria-hidden
                className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/60"
              />
              <span>{h}</span>
            </li>
          ))}
        </ul>
        {role.tech && role.tech.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {role.tech.map((t) => (
              <li
                key={t}
                className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-foreground/75"
              >
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>
      <dl className="w-full divide-y-2 divide-dashed divide-border text-xs">
        <div className="flex items-center justify-between px-4 py-3">
          <dt className="text-muted-foreground">Period</dt>
          <dd className="text-foreground/80">{role.period}</dd>
        </div>
        {role.location && (
          <div className="flex items-center justify-between px-4 py-3">
            <dt className="text-muted-foreground">Location</dt>
            <dd className="text-foreground/80">{role.location}</dd>
          </div>
        )}
      </dl>
    </article>
  )
}
