import { cn } from '../cn'

export type RibbonTone = 'live' | 'open' | 'work' | 'private'

const tones: Record<RibbonTone, string> = {
  live: 'from-emerald-600 to-teal-700 shadow-emerald-500/20',
  open: 'from-slate-600 to-slate-800 shadow-slate-500/20',
  work: 'from-blue-600 to-indigo-700 shadow-blue-500/20',
  private: 'from-neutral-600 to-neutral-800 shadow-neutral-500/20',
}

/** The diagonal status ribbon across a card's top-right corner. Its text slides on hover. */
export function Ribbon({ label, tone }: { label: string; tone: RibbonTone }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-0 right-0 z-10 size-32 overflow-hidden"
    >
      <div
        className={cn(
          'absolute top-8 -right-8 w-[160px] rotate-45 overflow-hidden bg-gradient-to-r py-1 text-[10px] font-bold tracking-wider text-white uppercase shadow-md transition-all duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105',
          tones[tone],
        )}
      >
        <div className="block w-full overflow-hidden whitespace-nowrap">
          <div className="inline-block min-w-full text-center transition-transform duration-1000 ease-in-out group-hover:-translate-x-1/3">
            {Array.from({ length: 6 }, () => label).join('   ')}
          </div>
        </div>
      </div>
    </div>
  )
}
