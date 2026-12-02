import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DemoLab } from '../../../../components/flutter/DemoLab'
import { Playground } from '../../../../components/flutter/Playground'
import { Terminal } from '../../../../components/flutter/Terminal'
import { flutterDemos } from '../../../../lib/demos'
import {
  experience,
  isEnabled,
  person,
  plainParagraphs,
  projectsFor,
  skillsByCategory,
} from '../../../../lib/content'
import { pageMetadata } from '../../../../lib/seo'

export function generateMetadata(): Metadata {
  if (!isEnabled('flutter')) return {}
  return pageMetadata({
    title: 'Lab · Flutter',
    description: 'Flutter apps compiled for the web, the starter app to play with, and a terminal.',
    path: '/flutter/lab',
    image: 'flutter',
  })
}

function SectionTitle({ id, children }: { id: string; children: string }) {
  return (
    <h2
      id={`${id}-title`}
      className="mb-3 border-t border-line pt-6 font-display text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl"
    >
      {children}
    </h2>
  )
}

// The hands-on part of the Flutter profile, one click from the main page.
export default function FlutterLab() {
  if (!isEnabled('flutter')) notFound()

  const me = person()
  const work = projectsFor('flutter')
  const links = me.contactLinks ?? []

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
      <header className="py-14 sm:py-20">
        <p className="eyebrow">Flutter · Lab</p>
        <h1 className="mt-4 font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.95] font-extrabold tracking-[-0.03em]">
          Try it in the browser
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          Real Flutter apps compiled for the web, Flutter’s starter app to change and watch the Dart
          update, and a terminal that answers questions about my work.
        </p>
      </header>

      <main className="space-y-24 pb-24">
        <section id="demos" aria-labelledby="demos-title" className="scroll-mt-16">
          <SectionTitle id="demos">Demo lab</SectionTitle>
          <p className="mb-8 max-w-xl text-muted">Each one loads only when you press Run.</p>
          <DemoLab demos={flutterDemos} />
        </section>

        <section id="playground" aria-labelledby="playground-title" className="scroll-mt-16">
          <SectionTitle id="playground">Playground</SectionTitle>
          <p className="mb-8 max-w-xl text-muted">
            Flutter’s starter app, rebuilt in the browser. Tap the button, change the seed colour,
            and watch the Flutter code update.
          </p>
          <Playground />
        </section>

        <section id="terminal" aria-labelledby="terminal-title" className="scroll-mt-16">
          <SectionTitle id="terminal">Terminal</SectionTitle>
          <p className="mb-8 max-w-xl text-muted">Type a command, or tap one below it.</p>
          <div className="max-w-3xl">
            <Terminal
              data={{
                name: me.name ?? '',
                headline: me.headlines?.[0]?.text ?? '',
                location: me.location ?? '',
                about: plainParagraphs(me.about),
                projects: work.map((p) => ({ title: p.title, href: `/flutter/${p.slug}` })),
                skills: skillsByCategory('flutter').flatMap((g) => g.skills.map((s) => s.name)),
                experience: experience('flutter').map((r) => `${r.title} @ ${r.employer}`),
                links: links.map(({ label, url }) => ({ label, url })),
              }}
            />
          </div>
        </section>
      </main>
    </div>
  )
}
