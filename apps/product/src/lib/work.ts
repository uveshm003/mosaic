import { postsFor, projectsFor, type ProductCanvas } from '@mosaic/web/content'
import type { Decision } from '../components/DecisionLog'
import { site } from './site'

/** Everything with a canvas: case studies first, then teardowns and proposals. */
export function canvasSources(): { title: string; href: string; canvas: ProductCanvas }[] {
  return [
    ...projectsFor(site.key).map((p) => ({
      title: p.title,
      href: `/projects/${p.slug}`,
      canvas: p.canvas,
    })),
    ...postsFor(site.key, ['teardown', 'improvement-proposal']).map((p) => ({
      title: p.title,
      href: `/blogs/${p.slug}`,
      canvas: p.canvas,
    })),
  ].filter((s): s is { title: string; href: string; canvas: ProductCanvas } => s.canvas !== null)
}

/** Up to four calls across the work, each asked once, with where it came from. */
export function topDecisions(): Decision[] {
  return canvasSources()
    .flatMap((s) =>
      s.canvas.decisions.map((d) => ({ ...d, from: { title: s.title, href: s.href } })),
    )
    .filter((d, i, all) => all.findIndex((x) => x.question === d.question) === i)
    .slice(0, 4)
}

/** A teardown or proposal is someone else's product: say so. */
export function analysisLabel(type: string, subject: string | null): string | null {
  if (type !== 'teardown' && type !== 'improvement-proposal') return null
  const name = subject?.trim() || 'the companies discussed'
  return `Independent analysis. Not affiliated with ${name}${name.endsWith('.') ? '' : '.'}`
}
