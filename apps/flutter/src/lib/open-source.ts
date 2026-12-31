// The merged pull requests on the Open source page. GitHub is asked at build time, so the daily
// deploy keeps the page current. open-source.json is the list as it was when last saved: it fills
// in when GitHub doesn't answer.
import saved from './open-source.json'

export interface Contribution {
  /** owner/name */
  repo: string
  number: number
  title: string
  /** YYYY-MM-DD */
  merged: string
}

export interface Repo {
  repo: string
  name: string
  about: string | null
}

const LOGIN = 'uveshm003'

/** Outside the page's subject: a server project in Go. */
const LEFT_OUT = ['agntcy/dir']

// Lumaviz is a library of my own, so it doesn't count as someone else's project.
const QUERY = `author:${LOGIN} is:pr is:merged -user:${LOGIN} -org:lumaviz`

export const allOnGitHub = `https://github.com/search?${new URLSearchParams({ q: QUERY, type: 'pullrequests' }).toString()}`

/** The projects by kind, in page order. One that isn't here yet goes under "Other projects". */
export const areas: { title: string; repos: Repo[] }[] = [
  {
    title: 'Packages by the Dart team and Google',
    repos: [
      {
        repo: 'dart-lang/dart_style',
        name: 'dart_style',
        about: 'The formatter behind dart format',
      },
      {
        repo: 'dart-lang/dartdoc',
        name: 'dartdoc',
        about: 'Creates the API documentation of Dart packages',
      },
      { repo: 'dart-lang/test', name: 'test', about: 'Dart’s testing library' },
      {
        repo: 'dart-lang/core',
        name: 'core',
        about: 'Dart’s core packages, such as args and convert',
      },
      { repo: 'dart-lang/tools', name: 'tools', about: 'Packages used to build Dart tools' },
      { repo: 'dart-lang/shelf', name: 'shelf', about: 'Web servers in Dart' },
      {
        repo: 'dart-lang/ecosystem',
        name: 'ecosystem',
        about: 'Checks that run on the Dart team’s packages',
      },
      {
        repo: 'googleapis/google-cloud-dart',
        name: 'google-cloud-dart',
        about: 'Google Cloud for Dart',
      },
    ],
  },
  {
    title: 'State and data',
    repos: [
      { repo: 'rrousselGit/riverpod', name: 'Riverpod', about: 'State management for Flutter' },
      { repo: 'felangel/bloc', name: 'BLoC', about: 'State management for Flutter' },
      { repo: 'rrousselGit/freezed', name: 'Freezed', about: 'Generates immutable data classes' },
      { repo: 'simolus3/drift', name: 'Drift', about: 'SQL databases for Dart and Flutter' },
      {
        repo: 'powersync-ja/powersync.dart',
        name: 'PowerSync',
        about: 'Keeps a local database in sync with a server',
      },
      { repo: 'groue/GRDB.swift', name: 'GRDB', about: 'SQLite databases for Swift apps' },
    ],
  },
  {
    title: 'Networking, servers and web',
    repos: [
      { repo: 'cfug/dio', name: 'Dio', about: 'HTTP client for Dart and Flutter' },
      {
        repo: 'serverpod/serverpod',
        name: 'Serverpod',
        about: 'Backend for Flutter apps, in Dart',
      },
      {
        repo: 'dart-frog-dev/dart_frog',
        name: 'Dart Frog',
        about: 'Small backend framework for Dart',
      },
      { repo: 'schultek/jaspr', name: 'Jaspr', about: 'Websites in Dart' },
      {
        repo: 'open-telemetry/opentelemetry-kotlin',
        name: 'OpenTelemetry Kotlin',
        about: 'Traces and logs for Kotlin apps',
      },
    ],
  },
  {
    title: 'Flutter plugins and widgets',
    repos: [
      {
        repo: 'juliansteenbakker/mobile_scanner',
        name: 'mobile_scanner',
        about: 'Barcode and QR code scanner',
      },
      { repo: 'flutter-stripe/flutter_stripe', name: 'flutter_stripe', about: 'Stripe payments' },
      {
        repo: 'jonasbark/flutter_in_app_update',
        name: 'in_app_update',
        about: 'In-app updates on Android',
      },
      { repo: 'serverpod/una', name: 'Una', about: 'A set of Flutter widgets' },
      {
        repo: 'alessonqueirozdev-hub/flutter_notemus',
        name: 'flutter_notemus',
        about: 'Draws sheet music',
      },
    ],
  },
  {
    title: 'Testing and developer tools',
    repos: [
      { repo: 'leancodepl/patrol', name: 'Patrol', about: 'UI testing for Flutter apps' },
      {
        repo: 'leancodepl/marionette_mcp',
        name: 'Marionette',
        about: 'Controls a running Flutter app from outside',
      },
      {
        repo: 'VeryGoodOpenSource/very_good_cli',
        name: 'Very Good CLI',
        about: 'Command-line tool for Flutter projects',
      },
      {
        repo: 'VeryGoodOpenSource/very_good_test_runner',
        name: 'Very Good Test Runner',
        about: 'Runs Dart and Flutter tests',
      },
      { repo: 'Kotlin/dokka', name: 'Dokka', about: 'Kotlin’s API documentation tool' },
      {
        repo: 'kevmoo/analytica.dart',
        name: 'analytica',
        about: 'Measures how complex Dart code is',
      },
    ],
  },
  {
    title: 'Apps',
    repos: [
      { repo: 'AntennaPod/AntennaPod', name: 'AntennaPod', about: 'Podcast player for Android' },
      {
        repo: 'ImranR98/Obtainium',
        name: 'Obtainium',
        about: 'Updates Android apps from their source',
      },
      { repo: 'TeamBitChord/BitChord', name: 'BitChord', about: 'Music player for Android' },
      { repo: 'SirusCodes/Heartry', name: 'Heartry', about: 'Notes app for writers' },
    ],
  },
]

/** Fixes worth explaining, in words that don't need the code. */
export const explained: { repo: string; number: number; problem: string; fix: string }[] = [
  {
    repo: 'simolus3/drift',
    number: 3941,
    problem:
      'If the connection dropped during a transaction, another query could reopen the database, and the rest of the transaction ran outside it.',
    fix: 'Reopening now waits until the running transaction has finished.',
  },
  {
    repo: 'powersync-ja/powersync.dart',
    number: 523,
    problem:
      'When the network went silent without closing, the app still said it was connected but stopped syncing.',
    fix: 'After 40 seconds without any data, the client now reconnects.',
  },
  {
    repo: 'juliansteenbakker/mobile_scanner',
    number: 1886,
    problem:
      'On Android, closing the scanner while the camera was still loading could turn the camera on afterwards.',
    fix: 'Closing it now cancels the pending start.',
  },
  {
    repo: 'AntennaPod/AntennaPod',
    number: 8997,
    problem:
      'The home screen widget kept showing an episode that had been deleted or reset while paused.',
    fix: 'The widget now updates as soon as the episode is cleared.',
  },
  {
    repo: 'leancodepl/patrol',
    number: 3328,
    problem:
      'Test files with names such as main.dart or class.dart made the generated test code fail to compile.',
    fix: 'The names in the generated code can no longer clash with Dart’s own.',
  },
  {
    repo: 'groue/GRDB.swift',
    number: 1900,
    problem:
      'Cancelling a read at the wrong moment left the database read-only, so every later write failed.',
    fix: 'The switch to read-only can no longer be interrupted halfway.',
  },
]

export const prUrl = (c: { repo: string; number: number }) =>
  `https://github.com/${c.repo}/pull/${String(c.number)}`

/** A pull request's title without its commit prefix: "fix(player): point the hint" → "Point the hint". */
export function tidy(title: string): string {
  // A package named in front, "[html] Fix" or "shelf_static: ignore", goes to the end.
  const [, bracket, prefix, rest = title] =
    /^(?:\[([\w-]+)\]|([a-z]+_[a-z_]+):)\s*(.+)$/.exec(title) ?? []
  const pkg = bracket ?? prefix
  const text = rest
    .replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, '')
    .replace(/^[a-z]+(\([^)]*\))?!?:\s+/, '')
  return text.charAt(0).toUpperCase() + text.slice(1) + (pkg ? ` (${pkg})` : '')
}

interface SearchPage {
  total_count: number
  items: {
    repository_url: string
    number: number
    title: string
    pull_request?: { merged_at: string | null }
  }[]
}

async function fromGitHub(): Promise<Contribution[]> {
  const token = process.env.GITHUB_TOKEN
  const found: Contribution[] = []
  for (let page = 1; page <= 10; page++) {
    const query = new URLSearchParams({ q: QUERY, per_page: '100', page: String(page) })
    const response = await fetch(`https://api.github.com/search/issues?${query.toString()}`, {
      headers: {
        accept: 'application/vnd.github+json',
        'user-agent': 'mosaic-site-build',
        ...(token && { authorization: `bearer ${token}` }),
      },
      signal: AbortSignal.timeout(15_000),
    })
    if (!response.ok) throw new Error(`GitHub answered ${String(response.status)}`)
    const json = (await response.json()) as SearchPage
    for (const item of json.items) {
      const merged = item.pull_request?.merged_at
      const repo = item.repository_url.split('/repos/')[1]
      if (merged && repo)
        found.push({ repo, number: item.number, title: item.title, merged: merged.slice(0, 10) })
    }
    if (json.items.length === 0 || page * 100 >= json.total_count) break
  }
  return found
}

/** Everything merged, newest first. */
export async function contributions(): Promise<Contribution[]> {
  let live: Contribution[] = []
  if (process.env.MOSAIC_OFFLINE !== '1') {
    try {
      live = await fromGitHub()
    } catch (error) {
      console.warn('Open source: using the saved list.', error)
    }
  }
  const all = new Map([...saved, ...live].map((c) => [prUrl(c), c]))
  return [...all.values()]
    .filter((c) => !LEFT_OUT.includes(c.repo))
    .sort((a, b) => b.merged.localeCompare(a.merged) || b.number - a.number)
}

/** The page's sections: each area's projects with their pull requests, without empty ones. */
export function byArea(all: Contribution[]) {
  const known = new Set(areas.flatMap((area) => area.repos.map((r) => r.repo)))
  const others = [...new Set(all.map((c) => c.repo))].filter((repo) => !known.has(repo))
  return [
    ...areas,
    {
      title: 'Other projects',
      repos: others.map((repo): Repo => ({ repo, name: repo.split('/')[1] ?? repo, about: null })),
    },
  ]
    .map((area) => ({
      title: area.title,
      repos: area.repos
        .map((r) => ({ ...r, merged: all.filter((c) => c.repo === r.repo) }))
        .filter((r) => r.merged.length > 0),
    }))
    .filter((area) => area.repos.length > 0)
}
