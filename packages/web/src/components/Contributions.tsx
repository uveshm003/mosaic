import type { ContributionCalendar } from '../github'

const CELL = 11
const GAP = 3
const STEP = CELL + GAP
const TOP = 18
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const dotted = (iso: string) => {
  const [y, m, d] = iso.split('-')
  return `${d ?? ''}.${m ?? ''}.${y ?? ''}`
}

/** The heatmap: one square per day, a month row above, and a caption with the total. */
export function Contributions({
  data,
  login,
  figure = '1',
}: {
  data: ContributionCalendar
  login: string
  figure?: string
}) {
  const width = data.weeks.length * STEP - GAP
  const height = TOP + 7 * STEP - GAP
  const labels: { x: number; text: string }[] = []
  let lastMonth = -1
  data.weeks.forEach((week, w) => {
    const first = week.find(Boolean)
    if (!first) return
    const month = Number(first.date.slice(5, 7)) - 1
    if (month !== lastMonth) {
      // Skip a label that would crowd the previous one.
      const x = w * STEP
      if (labels.length === 0 || x - (labels[labels.length - 1]?.x ?? 0) > STEP * 2.5) {
        labels.push({ x, text: MONTHS[month] ?? '' })
      }
      lastMonth = month
    }
  })

  return (
    <figure
      className="mx-auto flex w-max max-w-full flex-col gap-4 text-sm"
      aria-label="GitHub contributions"
    >
      <div className="max-w-full overflow-x-auto px-2 [scrollbar-width:none]" aria-hidden>
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${String(width)} ${String(height)}`}
          className="block"
        >
          {labels.map((l) => (
            <text
              key={`${String(l.x)}-${l.text}`}
              x={l.x}
              y={11}
              className="fill-muted-foreground text-[11px]"
            >
              {l.text}
            </text>
          ))}
          {data.weeks.map((week, w) =>
            week.map((day, d) =>
              day ? (
                <rect
                  key={day.date}
                  x={w * STEP}
                  y={TOP + d * STEP}
                  width={CELL}
                  height={CELL}
                  rx={2}
                  style={{ fill: `var(--contrib-${String(day.level)})` }}
                >
                  <title>
                    {day.count === null ? day.date : `${String(day.count)} on ${day.date}`}
                  </title>
                </rect>
              ) : null,
            ),
          )}
        </svg>
      </div>
      <div className="flex flex-wrap gap-1 px-2 whitespace-nowrap sm:gap-x-4">
        <figcaption className="text-pretty tabular-nums">
          <span className="mr-2 tracking-wide text-muted-foreground">Fig. {figure}.</span>
          {data.total.toLocaleString('en-US')} contributions, {dotted(data.from)} –{' '}
          {dotted(data.to)}. Source:{' '}
          <a
            href={`https://github.com/${login}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-border underline-offset-4 hover:decoration-foreground"
          >
            GitHub
          </a>
          .
        </figcaption>
        <div className="ml-auto flex items-center gap-[3px]" aria-hidden>
          <span className="mr-1 text-muted-foreground">Less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <span
              key={level}
              className="size-[11px] rounded-[2px]"
              style={{ background: `var(--contrib-${String(level)})` }}
            />
          ))}
          <span className="ml-1 text-muted-foreground">More</span>
        </div>
      </div>
    </figure>
  )
}
