/**
 * Borders for one cell of a two-column grid of cards: every cell has a bottom rule, and the
 * left cell of each row a right rule. With `wideFirst`, the first cell spans both columns (an
 * odd count then fills every row).
 */
export function cellClass(index: number, wideFirst = false): string {
  if (wideFirst && index === 0) return 'border-b-2 border-dashed border-border md:col-span-2'
  const column = wideFirst ? (index - 1) % 2 : index % 2
  return column === 0
    ? 'border-b-2 border-dashed border-border md:border-r-2'
    : 'border-b-2 border-dashed border-border'
}
