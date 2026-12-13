// The GitHub contributions calendar, read once at build time. A static site can't ask GitHub
// from the browser (no CORS on the calendar), so the deploy bakes it in, and the scheduled
// deploy keeps it fresh. Any failure leaves the section out rather than failing the build.

export interface ContributionDay {
  date: string
  level: 0 | 1 | 2 | 3 | 4
  count: number | null
}

export interface ContributionCalendar {
  total: number
  /** Columns of seven days, Sunday first, oldest week first. The first week may be partial. */
  weeks: (ContributionDay | null)[][]
  from: string
  to: string
}

// GraphQL's contributionLevel names; an unknown one reads as an empty day.
const levels: Record<string, ContributionDay['level']> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
}

function toWeeks(days: ContributionDay[]): (ContributionDay | null)[][] {
  const weeks: (ContributionDay | null)[][] = []
  for (const day of days) {
    const weekday = new Date(`${day.date}T00:00:00Z`).getUTCDay()
    if (weeks.length === 0 || weekday === 0) weeks.push(Array.from({ length: 7 }, () => null))
    const week = weeks[weeks.length - 1]
    if (week) week[weekday] = day
  }
  return weeks
}

function calendar(days: ContributionDay[], total: number): ContributionCalendar | null {
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date))
  const from = sorted[0]?.date
  const to = sorted[sorted.length - 1]?.date
  if (!from || !to) return null
  return { total, weeks: toWeeks(sorted), from, to }
}

/** Parses github.com/users/<login>/contributions, the public calendar fragment. */
export function parseContributionsHtml(html: string): ContributionCalendar | null {
  const counts = new Map<string, number>()
  for (const match of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const [, id, text] = match
    const count = /^(\d[\d,]*) contribution/.exec(text ?? '')?.[1]
    if (id) counts.set(id, count ? Number(count.replace(/,/g, '')) : 0)
  }
  const days: ContributionDay[] = []
  for (const match of html.matchAll(/<td\b[^>]*\bdata-date="([^"]+)"[^>]*>/g)) {
    const tag = match[0]
    const date = match[1]
    const level = Number(/\bdata-level="(\d)"/.exec(tag)?.[1] ?? 0)
    const id = /\bid="([^"]+)"/.exec(tag)?.[1]
    if (!date) continue
    days.push({
      date,
      level: Math.min(4, Math.max(0, level)) as ContributionDay['level'],
      count: id ? (counts.get(id) ?? null) : null,
    })
  }
  const total = /js-contribution-activity-description[^>]*>\s*([\d,]+)\s+contribution/.exec(
    html,
  )?.[1]
  const sum = days.reduce((n, d) => n + (d.count ?? 0), 0)
  return calendar(days, total ? Number(total.replace(/,/g, '')) : sum)
}

async function fromGraphQL(login: string, token: string): Promise<ContributionCalendar | null> {
  const query = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}}}`
  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { authorization: `bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({ query, variables: { login } }),
    signal: AbortSignal.timeout(15_000),
  })
  if (!response.ok) return null
  const json = (await response.json()) as {
    data?: {
      user?: {
        contributionsCollection?: {
          contributionCalendar?: {
            totalContributions: number
            weeks: {
              contributionDays: {
                date: string
                contributionCount: number
                contributionLevel: string
              }[]
            }[]
          }
        }
      }
    }
  }
  const cal = json.data?.user?.contributionsCollection?.contributionCalendar
  if (!cal) return null
  const days = cal.weeks.flatMap((w) =>
    w.contributionDays.map((d) => ({
      date: d.date,
      count: d.contributionCount,
      level: levels[d.contributionLevel] ?? 0,
    })),
  )
  return calendar(days, cal.totalContributions)
}

async function fromPage(login: string): Promise<ContributionCalendar | null> {
  const response = await fetch(
    `https://github.com/users/${encodeURIComponent(login)}/contributions`,
    {
      headers: { 'user-agent': 'mosaic-site-build' },
      signal: AbortSignal.timeout(15_000),
    },
  )
  if (!response.ok) return null
  return parseContributionsHtml(await response.text())
}

const cache = new Map<string, Promise<ContributionCalendar | null>>()

/**
 * The last year of contributions. Uses the GraphQL API when GITHUB_TOKEN is set, the public
 * calendar page otherwise. MOSAIC_OFFLINE=1 skips the request.
 */
export function contributions(login: string): Promise<ContributionCalendar | null> {
  if (process.env.MOSAIC_OFFLINE === '1') return Promise.resolve(null)
  let pending = cache.get(login)
  if (!pending) {
    const token = process.env.GITHUB_TOKEN
    pending = (token ? fromGraphQL(login, token) : fromPage(login)).catch((error: unknown) => {
      console.warn(`GitHub contributions for ${login} unavailable:`, error)
      return null
    })
    cache.set(login, pending)
  }
  return pending
}
