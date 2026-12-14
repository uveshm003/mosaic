import { describe, expect, it } from 'vitest'
import { MARK_COLORS, MARK_LEVELS, markCells, markSvg } from './mark'

describe('the mark', () => {
  it('is a 5 × 5 grid that fits its 48 × 48 box', () => {
    expect(MARK_LEVELS).toHaveLength(5)
    for (const row of MARK_LEVELS) expect(row).toHaveLength(5)
    const cells = markCells()
    expect(cells).toHaveLength(25)
    for (const cell of cells) {
      expect(cell.x).toBeGreaterThanOrEqual(0)
      expect(cell.x + cell.size).toBeLessThanOrEqual(48)
      expect(cell.y + cell.size).toBeLessThanOrEqual(48)
    }
  })

  it('draws a U: both sides and the bottom are lit, the inside mostly empty', () => {
    const lit = (r: number, c: number) => (MARK_LEVELS[r]?.[c] ?? 0) >= 2
    for (let r = 0; r < 4; r++) expect(lit(r, 0) && lit(r, 4)).toBe(true)
    for (let c = 1; c < 4; c++) expect(lit(4, c)).toBe(true)
    for (let r = 0; r < 4; r++) for (let c = 1; c < 4; c++) expect(lit(r, c)).toBe(false)
  })

  it('renders as an SVG document with the tile and every cell', () => {
    const svg = markSvg(32)
    expect(svg).toMatch(/^<svg [^>]*width="32" height="32"/)
    expect(svg.match(/<rect /g)).toHaveLength(26)
    expect(svg).toContain(MARK_COLORS[4])
  })
})
