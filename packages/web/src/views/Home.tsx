import { BookOpen, Briefcase, Layers } from 'lucide-react'
import { RoleCard } from '../components/Experience'
import { Hatch, Rule } from '../components/Frame'
import { GitHubSection } from '../components/GitHubSection'
import { cellClass } from '../components/grid'
import { Hero } from '../components/Hero'
import { Intro } from '../components/Intro'
import { PlainSection, Section, ViewAll } from '../components/Section'
import { SocialRow } from '../components/SocialRow'
import { SpotifyStrip } from '../components/SpotifyStrip'
import { Talk } from '../components/Talk'
import { TechStack } from '../components/TechStack'
import { hero, me, postsFor, projectsFor, roles, skillGroups } from '../content'
import type { SiteConfig } from '../site'
import { BlogGrid } from './Blogs'
import { ProjectGrid } from './Projects'

/** The Person markup for a home page. */
export function PersonJsonLd({ site }: { site: SiteConfig }) {
  const person = me()
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    jobTitle: site.role,
    homeLocation: person.location ? { '@type': 'Place', name: person.location } : undefined,
    url: site.url,
    sameAs: [person.github, person.linkedin].filter(Boolean),
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

/** Name, hero, the "let's talk" bar, social links and the Spotify strip. */
export function HomeTop({
  site,
  subject,
  resume = '/resume',
}: {
  site: SiteConfig
  /** The subject line of the "Email me" link. */
  subject?: string
  /** The social row's Resume link; null leaves it out. */
  resume?: string | null
}) {
  const person = me()
  const words = hero(site.key)
  return (
    <>
      <PersonJsonLd site={site} />
      <Rule />
      <Intro
        name={person.name}
        role={site.role}
        location={person.location}
        avatar={person.avatar}
        email={person.email}
      />
      <Rule />
      <div className="w-full bg-background">
        <Hero status={words.status} headline={words.headline} badges={words.badges}>
          {words.text}
        </Hero>
        <Talk
          title={words.talkTitle}
          text={words.talkText}
          email={person.email}
          subject={subject ?? `Opportunity for ${person.name.split(' ')[0] ?? ''}`}
          linkedin={person.linkedin}
        />
      </div>
      <SocialRow github={person.github} linkedin={person.linkedin} resume={resume} />
      <Hatch />
      {site.spotify && <SpotifyStrip endpoint={site.spotify} />}
    </>
  )
}

/** Tech Stack, from the site's resume variant. Leads with a hatch unless it's first. */
export function StackSection({
  site,
  caption = 'Tools I reach for. Pick an area to filter.',
  first = false,
}: {
  site: SiteConfig
  caption?: string
  first?: boolean
}) {
  const groups = skillGroups(site.variant)
  if (groups.length === 0) return null
  const login = me().githubLogin
  return (
    <>
      {!first && <Hatch />}
      <Section
        id="stack"
        icon={<Layers />}
        title="Tech Stack"
        caption={caption}
        link={login ? { href: `https://github.com/${login}`, label: `@${login}` } : null}
      >
        <TechStack groups={groups} />
      </Section>
    </>
  )
}

/** Experience, newest first, with the site's resume bullets. */
export function ExperienceSection({
  site,
  caption = 'Where I’ve shipped, newest first.',
}: {
  site: SiteConfig
  caption?: string
}) {
  const jobs = roles(site.variant)
  if (jobs.length === 0) return null
  const linkedin = me().linkedin
  return (
    <>
      <Hatch />
      <Section
        id="experience"
        icon={<Briefcase />}
        title="Experience"
        caption={caption}
        link={linkedin ? { href: linkedin, label: 'LinkedIn' } : null}
      >
        <div className="grid w-full grid-cols-1 md:grid-cols-2">
          {jobs.map((job, i) => (
            <RoleCard
              key={`${job.employer}-${job.period}`}
              role={{ ...job, highlights: job.highlights.slice(0, 4) }}
              className={cellClass(i, jobs.length % 2 === 1)}
            />
          ))}
        </div>
      </Section>
    </>
  )
}

/** The first four projects, with a link to the rest. */
export function ProjectsSection({
  site,
  title = 'My Projects',
}: {
  site: SiteConfig
  title?: string
}) {
  const work = projectsFor(site.key)
  if (work.length === 0) return null
  return (
    <>
      <Hatch />
      <PlainSection id="projects" title={title} viewAll="/projects">
        <ProjectGrid projects={work.slice(0, 4)} />
        <ViewAll href="/projects" />
      </PlainSection>
    </>
  )
}

/** GitHub contributions, when the person has a login. */
export function GitHubBlock() {
  const login = me().githubLogin
  if (!login) return null
  return (
    <>
      <Hatch />
      <GitHubSection login={login} />
    </>
  )
}

/** The latest four posts. Hidden until the first one. */
export function BlogsSection({
  site,
  caption = 'Notes on what I build, break, and learn.',
}: {
  site: SiteConfig
  caption?: string
}) {
  const posts = postsFor(site.key)
  if (posts.length === 0) return null
  return (
    <>
      <Hatch />
      <Section
        id="blogs"
        icon={<BookOpen />}
        title="My Blogs"
        caption={caption}
        link={{ href: '/blogs', label: 'all posts' }}
      >
        <BlogGrid posts={posts.slice(0, 4)} />
        <ViewAll href="/blogs" />
      </Section>
    </>
  )
}
