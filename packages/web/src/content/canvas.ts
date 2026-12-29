// The product canvases (journey, decisions, before/after) and the architecture diagram, as
// stored on projects and posts.
import type { Post, Project } from '@mosaic/content/payload-types'

export interface ProductCanvas {
  journey: { stage: string; userDoes: string | null; pain: string | null; fix: string | null }[]
  decisions: { question: string; options: string[]; chosen: string | null; why: string | null }[]
  comparison: {
    beforeTitle: string | null
    afterTitle: string | null
    before: string[]
    after: string[]
    beforeImage: string | null
    afterImage: string | null
  } | null
}

/** "Label: text" lines as table rows; empty unless every line has a label. */
export function caseRows(why: string | null): { label: string; text: string }[] {
  const lines = (why ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
  const rows = lines.flatMap((line) => {
    const match = /^([A-Z][a-z]+): (.+)$/.exec(line)
    return match?.[1] && match[2] ? [{ label: match[1], text: match[2] }] : []
  })
  return rows.length === lines.length ? rows : []
}

type CanvasSource = NonNullable<Project['canvas']> | NonNullable<Post['canvas']>

export function canvasOf(
  source: CanvasSource | null | undefined,
  image: (value: unknown) => string | null,
): ProductCanvas | null {
  if (!source) return null
  const c = source.comparison
  const comparison =
    c && ((c.before ?? []).length > 0 || (c.after ?? []).length > 0)
      ? {
          beforeTitle: c.beforeTitle ?? null,
          afterTitle: c.afterTitle ?? null,
          before: (c.before ?? []).map((row) => row.text),
          after: (c.after ?? []).map((row) => row.text),
          beforeImage: image(c.beforeImage),
          afterImage: image(c.afterImage),
        }
      : null
  const canvas: ProductCanvas = {
    journey: (source.journey ?? []).map((j) => ({
      stage: j.stage,
      userDoes: j.userDoes ?? null,
      pain: j.pain ?? null,
      fix: j.fix ?? null,
    })),
    decisions: (source.decisions ?? []).map((d) => ({
      question: d.question,
      options: (d.options ?? []).map((o) => o.text),
      chosen: d.chosen ?? null,
      why: d.why ?? null,
    })),
    comparison,
  }
  return canvas.journey.length || canvas.decisions.length || canvas.comparison ? canvas : null
}

export type NodeKind = 'client' | 'service' | 'data' | 'queue' | 'external'

export interface Architecture {
  nodes: {
    key: string
    label: string
    kind: NodeKind
    tech: string | null
    column: number
    row: number
  }[]
  edges: { from: string; to: string; label: string | null }[]
  trace: { from: string; to: string; label: string; code: string | null }[]
}

export function architectureOf(project: Project): Architecture | null {
  const nodes = project.architecture?.nodes ?? []
  if (nodes.length === 0) return null
  return {
    nodes: nodes.map((n) => ({
      key: n.key,
      label: n.label,
      kind: n.kind,
      tech: n.tech ?? null,
      column: n.column,
      row: n.row,
    })),
    edges: (project.architecture?.edges ?? []).map((e) => ({
      from: e.from,
      to: e.to,
      label: e.label ?? null,
    })),
    trace: (project.architecture?.trace ?? []).map((t) => ({
      from: t.from,
      to: t.to,
      label: t.label,
      code: t.code ?? null,
    })),
  }
}
