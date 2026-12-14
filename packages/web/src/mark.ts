// The sites' mark: a "U" drawn as a 5 × 5 patch of a GitHub contribution graph, in GitHub's
// dark greens on a dark tile, so it reads the same in light and dark mode. Plain TypeScript
// with no JSX: e2e/og-sites.mjs imports it to draw the favicon and social image.

/** Contribution level per cell, rows top to bottom. 0 is an empty day. */
export const MARK_LEVELS: readonly (readonly number[])[] = [
  [4, 0, 0, 0, 3],
  [3, 0, 1, 0, 4],
  [4, 0, 0, 0, 3],
  [3, 0, 0, 1, 4],
  [1, 4, 3, 4, 0],
]

/** GitHub's dark-theme contribution colours, level 0 to 4. */
export const MARK_COLORS = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'] as const
export const MARK_TILE = '#0d1117'

// Geometry in a 48 × 48 box: 6 of padding, 5.6 cells, 2 of gap.
const PAD = 6
const CELL = 5.6
const GAP = 2

export interface MarkCell {
  x: number
  y: number
  size: number
  fill: string
}

/** Every cell's position and colour in the 48 × 48 box. */
export function markCells(): MarkCell[] {
  return MARK_LEVELS.flatMap((row, r) =>
    row.map((level, c) => ({
      x: PAD + c * (CELL + GAP),
      y: PAD + r * (CELL + GAP),
      size: CELL,
      fill: MARK_COLORS[level] ?? MARK_COLORS[0],
    })),
  )
}

/** The mark as a standalone SVG document, for icons and images. */
export function markSvg(size: number, radius = 10): string {
  const cells = markCells()
    .map(
      (cell) =>
        `<rect x="${String(cell.x)}" y="${String(cell.y)}" width="${String(cell.size)}" height="${String(cell.size)}" rx="1.2" fill="${cell.fill}"/>`,
    )
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${String(size)}" height="${String(size)}" viewBox="0 0 48 48"><rect width="48" height="48" rx="${String(radius)}" fill="${MARK_TILE}"/>${cells}</svg>`
}
