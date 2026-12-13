import type { Experiment } from '../lib/lab'

// Drawn previews for the lab experiments that have no screenshot.
export function ExperimentPreview({ kind }: { kind: Experiment['kind'] }) {
  if (kind === 'terminal') {
    return (
      <div
        aria-hidden
        className="w-4/5 overflow-hidden rounded-xl border border-border bg-neutral-950 font-mono text-[11px] text-neutral-300 shadow-sm"
      >
        <div className="border-b border-white/10 px-3 py-2 text-[10px] text-neutral-400">
          ~/portfolio — zsh
        </div>
        <div className="space-y-1.5 px-3 py-3">
          <p>
            <span className="text-emerald-400">❯</span> whoami
          </p>
          <p className="text-neutral-400">Flutter and native Android engineer.</p>
          <p>
            <span className="text-emerald-400">❯</span> projects
          </p>
          <p className="text-neutral-400">
            <span className="text-emerald-400">▸</span> SyncIT
          </p>
          <p className="text-neutral-400">
            <span className="text-emerald-400">▸</span> Anchor
          </p>
          <p>
            <span className="text-emerald-400">❯</span>{' '}
            <span className="inline-block h-3 w-1.5 translate-y-0.5 bg-emerald-400" />
          </p>
        </div>
      </div>
    )
  }
  return (
    <div
      aria-hidden
      className="relative flex h-[85%] max-h-72 w-40 flex-col overflow-hidden rounded-[1.6rem] border-4 border-border bg-[oklch(0.98_0.01_265)] text-[#1c1b20] shadow-sm"
    >
      <div className="bg-[oklch(0.92_0.05_265)] px-3 pt-6 pb-2 text-[10px] font-medium">
        Flutter Demo Home Page
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-1 text-center text-[9px]">
        <p>You have pushed the button this many times:</p>
        <p className="text-2xl font-semibold">3</p>
      </div>
      <span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-xl bg-[oklch(0.92_0.05_265)] text-lg">
        +
      </span>
    </div>
  )
}
