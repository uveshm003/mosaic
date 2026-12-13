import { cn } from '../cn'
import { markCells, MARK_TILE } from '../mark'

/** The sites' mark (see mark.ts), standing in for a photo. Decorative: the name is beside it. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={cn('shrink-0', className)}>
      <rect width="48" height="48" rx="10" fill={MARK_TILE} />
      {markCells().map((cell) => (
        <rect
          key={`${String(cell.x)}-${String(cell.y)}`}
          x={cell.x}
          y={cell.y}
          width={cell.size}
          height={cell.size}
          rx={1.2}
          fill={cell.fill}
        />
      ))}
    </svg>
  )
}
