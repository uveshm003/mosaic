// The Lab: the Flutter web demos built from demos/flutter by `pnpm demos:build`, the starter
// app to play with, and the terminal. They're code in this repo, not CMS content.
export type Experiment =
  | { kind: 'demo'; slug: string; title: string; blurb: string; shows: string[]; tag: string }
  | {
      kind: 'playground' | 'terminal'
      slug: string
      title: string
      blurb: string
      shows: string[]
      tag: string
    }

export const experiments: Experiment[] = [
  {
    kind: 'demo',
    slug: 'animations',
    title: 'Animation lab',
    blurb:
      'Curves, implicit animations, Hero transitions and a staggered list, each with the Dart that drives it.',
    shows: ['AnimationController', 'Hero', 'PageRouteBuilder', 'CustomPainter'],
    tag: 'Flutter web',
  },
  {
    kind: 'demo',
    slug: 'dashboard',
    title: 'Device dashboard',
    blurb:
      'A simulated fleet of field sensors: live charts, threshold alerts, and an offline queue that syncs when the connection returns.',
    shows: ['ChangeNotifier', 'CustomPainter', 'Adaptive layout', 'Offline-first'],
    tag: 'Flutter web',
  },
  {
    kind: 'demo',
    slug: 'state',
    title: 'State visualiser',
    blurb:
      'A small shop on Riverpod beside a live graph of its providers. See what recomputes, and what select saves.',
    shows: ['Riverpod 3', 'ProviderObserver', 'select', 'Derived state'],
    tag: 'Flutter web',
  },
  {
    kind: 'demo',
    slug: 'game',
    title: 'Hot reload',
    blurb:
      'A small Flame arcade game: squash the bugs before they reach your build, with Flutter menus over the game canvas.',
    shows: ['Flame', 'Components', 'Particles', 'Overlays'],
    tag: 'Flutter web',
  },
  {
    kind: 'playground',
    slug: 'playground',
    title: 'Counter playground',
    blurb:
      'Flutter’s starter app, rebuilt in the browser. Change the seed colour and the button shape, and watch the Dart update.',
    shows: ['ColorScheme.fromSeed', 'ThemeData', 'FloatingActionButton'],
    tag: 'Interactive',
  },
  {
    kind: 'terminal',
    slug: 'terminal',
    title: 'Portfolio terminal',
    blurb: 'A small shell that answers questions about my work: try whoami, projects or skills.',
    shows: ['help', 'whoami', 'projects', 'contact'],
    tag: 'Interactive',
  },
]

export const demoSrc = (slug: string) => `/demos/${slug}/index.html`
export const posterOf = (e: Experiment) => (e.kind === 'demo' ? `/posters/${e.slug}.webp` : null)
