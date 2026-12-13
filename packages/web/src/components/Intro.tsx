import { CopyEmail } from './CopyEmail'

export interface IntroProps {
  name: string
  role: string
  location?: string | null
  avatar?: string | null
  email?: string | null
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((word) => word[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase()

/** The first row of a home page: photo, greeting, role and the copy-email button. */
export function Intro({ name, role, location, avatar, email }: IntroProps) {
  const first = name.split(/\s+/)[0] ?? name
  return (
    <div className="flex w-full items-center justify-between gap-4 px-6 py-4">
      <div className="flex min-w-0 items-center gap-4">
        {avatar ? (
          // A plain img: the export has no image optimizer.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={avatar}
            alt={name}
            width={48}
            height={48}
            className="size-12 shrink-0 rounded-lg border border-border object-cover"
          />
        ) : (
          <span
            aria-hidden
            className="grid size-12 shrink-0 place-items-center rounded-lg border border-border bg-foreground text-sm font-semibold tracking-tight text-background"
          >
            {initials(name)}
          </span>
        )}
        <div className="flex min-w-0 flex-col">
          <h1 className="truncate text-base font-medium tracking-tight sm:text-lg">
            Hey, I&apos;m {first}!
          </h1>
          <p className="truncate text-xs tracking-wide text-muted-foreground">
            {role}
            {location && (
              <>
                {' '}
                <span className="font-light">•</span> {location}
              </>
            )}
          </p>
        </div>
      </div>
      {email && <CopyEmail email={email} />}
    </div>
  )
}
