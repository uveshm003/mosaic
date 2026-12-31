// The Lab: the playground and two finished demos, all built from demos/flutter by
// `pnpm demos:build`. They're code in this repo, not CMS content.
export interface Demo {
  slug: string
  title: string
  blurb: string
  shows: string[]
}

export const demos: Demo[] = [
  {
    slug: 'dashboard',
    title: 'Device dashboard',
    blurb:
      'A simulated fleet of field sensors, with live charts, alerts and a queue that syncs when the connection returns.',
    shows: ['ChangeNotifier', 'CustomPainter', 'Adaptive layout', 'Offline queue'],
  },
  {
    slug: 'game',
    title: 'Hot reload',
    blurb: 'A small arcade game built with Flame. Squash the bugs before they reach your build.',
    shows: ['Flame', 'Components', 'Particles', 'Overlays'],
  },
]

/** Places to start in the playground. `place` is what its links carry after the #:
    a topic from demos/flutter/playground/lib/src/topics, with the options that differ. */
export const starts: { label: string; place: string }[] = [
  { label: 'Throw a card on a spring', place: 'spring?stiffness=300&damping=5' },
  { label: 'Line up a row', place: 'flex?main=spaceBetween&gap=0&count=3' },
  { label: 'Reflow a photo grid', place: 'grid?extent=120&gap=2&radius=0' },
  { label: 'Style a checkout button', place: 'button?label=Pay+%E2%82%B9499&radius=12&x=64&y=20' },
  {
    label: 'Theme an app from one colour',
    place: 'theme?seed=C2185B&variant=expressive&radius=28',
  },
  { label: 'Compare animation curves', place: 'curves?curve=bounceOut&ms=1400' },
  { label: 'Fly an icon between pages', place: 'transition?kind=slide+up' },
  { label: 'Draw a flower', place: 'rose?n=6&d=1&stroke=6&from=F2B705&to=C2185B' },
  { label: 'See what Riverpod rebuilds', place: 'state?select=false' },
]

export const demoSrc = (slug: string) => `/demos/${slug}/index.html`

/** DartPad has only Flutter's own packages in a new project. Riverpod's code starts from the
    package's example instead, whose pubspec lists it. */
export const dartPadProject = (code: string) =>
  code.includes('package:flutter_riverpod/')
    ? 'package=flutter_riverpod&version=3.5.0&root=example'
    : ''

/** Whether a page address's hash is a place in the playground, not some other anchor. */
export const isPlace = (hash: string) => /^[a-z]+(\?[^#]*)?$/.test(hash) && hash !== 'main'
