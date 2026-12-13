'use client'

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

export interface TerminalData {
  name: string
  headline: string
  location: string
  about: string[]
  projects: { title: string; href: string | null }[]
  skills: string[]
  experience: string[]
  links: { label: string; url: string }[]
}

type Line = { id: number; prompt?: string; body: ReactNode }

const chips = ['help', 'whoami', 'projects', 'skills', 'contact'] as const
const CLEAR = Symbol('clear')

function run(command: string, data: TerminalData): ReactNode | typeof CLEAR {
  const [cmd = '', ...args] = command.trim().toLowerCase().split(/\s+/)
  switch (cmd) {
    case '':
      return null
    case 'help':
      return (
        <ul className="grid grid-cols-[7rem_1fr] gap-x-3">
          {[
            ['whoami', 'who is this?'],
            ['about', 'the longer story'],
            ['projects', 'selected work'],
            ['skills', 'what I build with'],
            ['experience', 'where I have worked'],
            ['contact', 'ways to reach me'],
            ['clear', 'clear the screen'],
          ].map(([c, d]) => (
            <li key={c} className="contents">
              <span className="text-emerald-400">{c}</span>
              <span className="text-neutral-400">{d}</span>
            </li>
          ))}
        </ul>
      )
    case 'whoami':
      return `${data.name}, ${data.headline.toLowerCase()} based in ${data.location}.`
    case 'about':
      return data.about.map((p, i) => (
        <p key={i} className="mb-2 last:mb-0">
          {p}
        </p>
      ))
    case 'projects':
    case 'ls':
      return (
        <ul>
          {data.projects.map((p) => (
            <li key={p.title}>
              <span className="text-emerald-400">▸ </span>
              {p.href ? (
                <a
                  href={p.href}
                  className="underline decoration-dotted underline-offset-4 hover:text-emerald-300"
                >
                  {p.title}
                </a>
              ) : (
                p.title
              )}
            </li>
          ))}
        </ul>
      )
    case 'skills':
      return data.skills.join(' · ')
    case 'experience':
      return (
        <ul>
          {data.experience.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      )
    case 'contact':
      return (
        <ul>
          {data.links.map((l) => (
            <li key={l.url}>
              <a href={l.url} className="text-emerald-400 underline-offset-4 hover:underline">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )
    case 'clear':
      return CLEAR
    case 'sudo':
      return args.join(' ') === 'hire'
        ? 'Permission granted. Type “contact” to reach me.'
        : 'Nice try.'
    default:
      return `command not found: ${cmd}. Try “help”.`
  }
}

export function Terminal({ data }: { data: TerminalData }) {
  const [lines, setLines] = useState<Line[]>([
    {
      id: 0,
      body: <span className="text-neutral-400">Type a command, or tap one below. Try “help”.</span>,
    },
  ])
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [cursor, setCursor] = useState(-1)
  const screen = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const nextId = useRef(1)

  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight })
  }, [lines])

  const submit = (command: string) => {
    const output = run(command, data)
    if (output === CLEAR) {
      setLines([])
    } else {
      setLines((prev) => [...prev, { id: nextId.current++, prompt: command, body: output }])
    }
    if (command.trim()) setHistory((prev) => [command, ...prev].slice(0, 20))
    setCursor(-1)
    setValue('')
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') submit(value)
    if (event.key === 'ArrowUp' && history.length > 0) {
      event.preventDefault()
      const next = Math.min(cursor + 1, history.length - 1)
      setCursor(next)
      setValue(history[next] ?? '')
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      const next = Math.max(cursor - 1, -1)
      setCursor(next)
      setValue(next === -1 ? '' : (history[next] ?? ''))
    }
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-neutral-950 font-mono text-[13px] text-neutral-100">
      <div className="border-b border-white/10 px-4 py-3 text-xs text-neutral-400">
        <span>~/portfolio — zsh</span>
      </div>
      <div
        ref={screen}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        className="h-64 space-y-3 overflow-y-auto px-4 py-4 leading-relaxed"
        onClick={() => input.current?.focus()}
      >
        {lines.map((line) => (
          <div key={line.id}>
            {line.prompt !== undefined && (
              <p>
                <span className="text-emerald-400">❯</span> {line.prompt}
              </p>
            )}
            <div className="text-neutral-200">{line.body}</div>
          </div>
        ))}
        <label className="flex items-center gap-2">
          <span className="text-emerald-400" aria-hidden>
            ❯
          </span>
          <span className="sr-only">Terminal command</span>
          <input
            ref={input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="w-full bg-transparent caret-emerald-400 outline-none"
          />
        </label>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-white/10 px-4 py-3">
        {chips.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => submit(chip)}
            className="rounded-md border border-white/10 px-3 py-1 text-xs text-neutral-400 transition hover:border-emerald-400/60 hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  )
}
