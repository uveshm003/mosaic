import type { ReactNode } from 'react'

/* Simple drawings for products whose screens aren't ours to publish. Not to scale and not
   copies of the real thing. Green is the product, grey is what it works with. */

const phone = (x: number, y: number) => (
  <>
    <rect x={x} y={y} width={34} height={64} rx={6} />
    <path d={`M${String(x + 13)} ${String(y + 58)}h8`} />
  </>
)

const drawings: Partial<Record<string, { grey: ReactNode; green: ReactNode }>> = {
  // A gas detector, sending its readings to a phone.
  syncit: {
    grey: (
      <>
        <path d="M46 30V14M42 14h8" />
        <rect x={30} y={30} width={32} height={58} rx={7} />
        <rect x={36} y={37} width={20} height={16} rx={2} />
        <path d="M40 63h.01M46 63h.01M52 63h.01M40 71h.01M46 71h.01M52 71h.01" strokeWidth={3.5} />
      </>
    ),
    green: (
      <>
        <path d="M71 50a12 12 0 0 1 0 14M78 45a21 21 0 0 1 0 24" />
        {phone(94, 24)}
        <path d="m99 62 6-9 5 5 6-15 7 9" />
      </>
    ),
  },
  // A robot with trays.
  dasher: {
    grey: (
      <>
        <path d="M58 90h44M64 90V44M96 90V44" />
        <path d="M70 57a10 7 0 0 1 20 0M80 50v-2M70 78h7v-6h-7zM83 78h7l-1-7h-5z" />
        <circle cx={66} cy={95} r={4} />
        <circle cx={94} cy={95} r={4} />
      </>
    ),
    green: (
      <>
        <rect x={60} y={16} width={40} height={26} rx={7} />
        <path d="M73 27v3M87 27v3M75 35q5 3 10 0" />
        <path d="M58 60h44M58 80h44" />
      </>
    ),
  },
  // A robot with a large ad screen, and the dashboard that schedules it.
  odigo: {
    grey: (
      <>
        <path d="M36 86h32l4 8H32z" />
        <rect x={94} y={34} width={44} height={34} rx={4} />
        <path d="M110 76h12M116 68v8M101 43h12M101 51h20M101 59h16" />
        <path d="M76 51h12" strokeDasharray="2 4" />
      </>
    ),
    green: (
      <>
        <rect x={34} y={26} width={36} height={60} rx={5} />
        <path d="m47 47 12 8-12 8z" />
        <circle cx={52} cy={16} r={5} />
      </>
    ),
  },
  // An electric bike and its phone app.
  'smx-drives': {
    grey: (
      <>
        <circle cx={34} cy={72} r={17} />
        <circle cx={90} cy={72} r={17} />
        <path d="m34 72 14-30h30l12 30M48 42l14 30h-28M62 72l16-30M78 42l-3-9h9M43 34h11M48 42l-2-8" />
      </>
    ),
    green: (
      <>
        {phone(114, 24)}
        <path d="m133 38-7 12h9l-7 12" />
      </>
    ),
  },
  // Price candles and a portfolio share.
  takeprofit: {
    grey: (
      <>
        <path d="M24 90h76M36 80V52M52 74V40M68 64V34M84 52V20" />
        <circle cx={124} cy={64} r={18} />
      </>
    ),
    green: (
      <>
        <rect x={32} y={58} width={8} height={16} rx={1.5} />
        <rect x={48} y={46} width={8} height={20} rx={1.5} />
        <rect x={64} y={40} width={8} height={16} rx={1.5} />
        <rect x={80} y={26} width={8} height={18} rx={1.5} />
        <path d="M124 64V46a18 18 0 0 1 17 24z" />
      </>
    ),
  },
  // Four kinds of apps, on a laptop.
  'kaymatech-apps': {
    grey: (
      <>
        <rect x={36} y={18} width={88} height={62} rx={5} />
        <path d="M26 90h108l-6-10H32z" />
      </>
    ),
    green: (
      <>
        <path d="M50 28h9l5 5v13H50zM54 38h6" />
        <rect x={74} y={28} width={18} height={18} rx={3} />
        <path d="m74 43 6-7 5 5 3-3 4 4" />
        <path d="m102 30 12 7-12 7z" />
        <path d="M57 55q1 7 8 8-7 1-8 8-1-7-8-8 7-1 8-8z" />
        <circle cx={83} cy={63} r={6.5} />
        <path d="m88 68 5 5M102 58h12M102 64h12M102 70h7" />
      </>
    ),
  },
}

/** The drawing for a product, or nothing. Decorative: the row's text says what it is. */
export function drawing(slug: string): ReactNode {
  const parts = drawings[slug]
  if (!parts) return null
  return (
    <svg
      viewBox="0 0 160 108"
      aria-hidden
      fill="none"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-full rounded-lg border border-border bg-muted"
    >
      <g className="stroke-muted-foreground">{parts.grey}</g>
      <g className="stroke-primary">{parts.green}</g>
    </svg>
  )
}
