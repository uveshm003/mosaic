import { Rule } from '@mosaic/web'
import type { ProductCanvas } from '@mosaic/web/content'
import { BeforeAfter } from './BeforeAfter'
import { DecisionLog } from './DecisionLog'
import { JourneyMap } from './JourneyMap'

/** A case study's or teardown's canvases, under its write-up. */
export function Canvases({ canvas }: { canvas: ProductCanvas | null }) {
  if (!canvas) return null
  return (
    <>
      {canvas.journey.length > 0 && (
        <>
          <Rule />
          <section aria-labelledby="journey" className="px-6 py-8">
            <h2 id="journey" className="text-xl font-semibold tracking-tight">
              The journey
            </h2>
            <p className="mt-1 mb-4 text-sm text-muted-foreground">
              What people do at each stage, where it hurts, and the fix. Scrub through it.
            </p>
            <JourneyMap journey={canvas.journey} />
          </section>
        </>
      )}
      {canvas.decisions.length > 0 && (
        <>
          <Rule />
          <section aria-labelledby="decisions" className="pt-8">
            <h2 id="decisions" className="px-6 text-xl font-semibold tracking-tight">
              The calls
            </h2>
            <p className="mt-1 px-6 pb-4 text-sm text-muted-foreground">
              What was on the table, what I chose, and why.
            </p>
            <div className="border-t-2 border-dashed border-border">
              <DecisionLog decisions={canvas.decisions} />
            </div>
          </section>
        </>
      )}
      {canvas.comparison && (
        <>
          <Rule />
          <section aria-labelledby="compare" className="px-6 py-8">
            <h2 id="compare" className="text-xl font-semibold tracking-tight">
              Before and after
            </h2>
            <p className="mt-1 mb-4 text-sm text-muted-foreground">Drag to compare.</p>
            <BeforeAfter comparison={canvas.comparison} />
          </section>
        </>
      )}
    </>
  )
}
