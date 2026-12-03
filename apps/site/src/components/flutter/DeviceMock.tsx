// Drawn app mockups in the page's own palette, until real screenshots replace them. `tone` picks
// the accent, so neighbouring cards differ without a rainbow of hues.
export function DeviceMock({
  kind,
  tone,
  label,
}: {
  kind: 'phone' | 'desktop'
  tone: 'accent' | 'accent-2'
  label: string
}) {
  const accent = `var(--${tone})`
  const surface = 'var(--surface)'
  const line = 'var(--line)'
  const muted = 'var(--muted)'
  const ink = 'var(--bg)'
  const initial = label
    .replace(/^Sample:\s*/, '')
    .slice(0, 1)
    .toUpperCase()

  if (kind === 'desktop') {
    return (
      <svg
        viewBox="0 0 320 200"
        role="img"
        aria-label={`${label}, desktop app mockup`}
        className="w-full"
      >
        <rect x="1" y="1" width="318" height="198" rx="4" fill={surface} stroke={line} />
        <rect x="1" y="1" width="318" height="20" rx="4" fill={line} />
        <rect x="10" y="30" width="62" height="160" rx="2" fill={ink} />
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x="20"
            y={44 + i * 18}
            width={i === 0 ? 42 : 34}
            height="6"
            fill={i === 0 ? accent : muted}
            opacity={i === 0 ? 1 : 0.5}
          />
        ))}
        <rect x="84" y="30" width="226" height="54" rx="2" fill={accent} />
        <text x="100" y="64" fontSize="20" fontWeight="800" fill={ink}>
          {initial}
        </text>
        <rect x="84" y="94" width="108" height="96" rx="2" fill={ink} />
        <rect x="202" y="94" width="108" height="44" rx="2" fill={ink} />
        <rect x="202" y="146" width="108" height="44" rx="2" fill={ink} />
        <polyline
          points="94,172 112,152 128,162 148,132 168,142 182,114"
          fill="none"
          stroke={accent}
          strokeWidth="3"
        />
      </svg>
    )
  }
  return (
    <svg
      viewBox="0 0 150 300"
      role="img"
      aria-label={`${label}, phone app mockup`}
      className="h-full"
    >
      <rect x="2" y="2" width="146" height="296" rx="22" fill={ink} stroke={line} strokeWidth="2" />
      <rect x="10" y="10" width="130" height="280" rx="15" fill={surface} />
      <rect x="10" y="10" width="130" height="90" rx="15" fill={accent} />
      <rect x="10" y="80" width="130" height="20" fill={accent} />
      <text x="24" y="70" fontSize="26" fontWeight="800" fill={ink}>
        {initial}
      </text>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="20" y={114 + i * 46} width="110" height="38" rx="3" fill={ink} />
          <rect x="30" y={126 + i * 46} width="14" height="14" fill={i === 0 ? accent : muted} />
          <rect x="52" y={127 + i * 46} width={60 - i * 10} height="5" fill={muted} />
          <rect x="52" y={136 + i * 46} width="38" height="4" fill={muted} opacity="0.5" />
        </g>
      ))}
      <rect x="10" y="256" width="130" height="34" fill={line} />
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={30 + i * 27}
          y="269"
          width="8"
          height="8"
          fill={i === 0 ? accent : muted}
        />
      ))}
    </svg>
  )
}
