import {
  BlogCard,
  cellClass,
  Frame,
  GitHubSection,
  Hatch,
  Hero,
  Intro,
  LabCard,
  PlainSection,
  ProjectCard,
  RoleCard,
  Rule,
  Section,
  SocialRow,
  SpotifyStrip,
  Talk,
  TechStack,
  ViewAll,
} from '@mosaic/web'
import {
  cardLinks,
  hero,
  isEnabled,
  me,
  postsFor,
  projectsFor,
  ribbonFor,
  roles,
  skillGroups,
} from '@mosaic/web/content'
import { BookOpen, Briefcase, FlaskConical, Layers } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { experiments, posterOf } from '../lib/lab'
import { pageMetadata } from '../lib/seo'
import { site } from '../lib/site'

export function generateMetadata(): Metadata {
  return pageMetadata({ title: null, path: '/' })
}

export default function Home() {
  if (!isEnabled('flutter')) notFound()

  const person = me()
  const words = hero('flutter')
  const work = projectsFor('flutter')
  const jobs = roles('flutter')
  const posts = postsFor('flutter')
  const groups = skillGroups('flutter')
  const githubLink = person.githubLogin
    ? { href: `https://github.com/${person.githubLogin}`, label: `@${person.githubLogin}` }
    : null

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
    <Frame>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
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
          subject={`Opportunity for ${person.name.split(' ')[0] ?? ''}`}
          linkedin={person.linkedin}
        />
      </div>
      <SocialRow github={person.github} linkedin={person.linkedin} resume="/resume" />
      <Hatch />

      {site.spotify && <SpotifyStrip endpoint={site.spotify} />}

      {groups.length > 0 && (
        <Section
          id="stack"
          icon={<Layers />}
          title="Tech Stack"
          caption="Tools I reach for. Pick an area to filter."
          link={githubLink}
        >
          <TechStack groups={groups} />
        </Section>
      )}

      {jobs.length > 0 && (
        <>
          <Hatch />
          <Section
            id="experience"
            icon={<Briefcase />}
            title="Experience"
            caption="Where I’ve shipped, newest first."
            link={person.linkedin ? { href: person.linkedin, label: 'LinkedIn' } : null}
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
      )}

      {work.length > 0 && (
        <>
          <Hatch />
          <PlainSection id="projects" title="My Projects" viewAll="/projects">
            <div className="grid w-full grid-cols-1 md:grid-cols-2">
              {work.slice(0, 4).map((project, i) => (
                <ProjectCard
                  key={project.slug}
                  index={i}
                  href={`/projects/${project.slug}`}
                  title={project.title}
                  summary={project.summary}
                  image={project.images[0] ?? null}
                  kicker={project.employer ?? project.platforms.join(' · ')}
                  tech={project.tech}
                  ribbon={ribbonFor(project)}
                  links={cardLinks(project, `/projects/${project.slug}`)}
                  className={cellClass(i)}
                />
              ))}
            </div>
            <ViewAll href="/projects" />
          </PlainSection>
        </>
      )}

      {person.githubLogin && (
        <>
          <Hatch />
          <GitHubSection login={person.githubLogin} />
        </>
      )}

      <Hatch />
      <Section
        id="lab"
        icon={<FlaskConical />}
        title="Flutter Lab"
        caption="Real Flutter apps compiled for the web, a playground and a terminal. Run them right here."
        link={{ href: '/lab', label: 'view all' }}
      >
        <div className="w-full py-2">
          <div className="grid grid-cols-1 border-y-2 border-dashed border-border sm:grid-cols-2">
            {experiments.slice(0, 2).map((e, i) => (
              <LabCard
                key={e.slug}
                href={`/lab/${e.slug}`}
                number={i + 1}
                title={e.title}
                text={e.blurb}
                tags={[e.tag, e.shows[0] ?? ''].filter(Boolean)}
                image={posterOf(e)}
                className={
                  i === 0
                    ? 'border-b-2 border-dashed border-border sm:border-r-2 sm:border-b-0'
                    : ''
                }
              />
            ))}
          </div>
        </div>
      </Section>

      {posts.length > 0 && (
        <>
          <Hatch />
          <Section
            id="blogs"
            icon={<BookOpen />}
            title="My Blogs"
            caption="Notes on what I build, break, and learn."
            link={{ href: '/blogs', label: 'all posts' }}
          >
            <div className="grid w-full grid-cols-1 md:grid-cols-2">
              {posts.slice(0, 4).map((post, i) => (
                <BlogCard
                  key={post.slug}
                  href={`/blogs/${post.slug}`}
                  title={post.title}
                  excerpt={post.excerpt}
                  minutes={post.minutes}
                  tags={post.tags.slice(0, 3)}
                  className={cellClass(i)}
                />
              ))}
            </div>
            <ViewAll href="/blogs" />
          </Section>
        </>
      )}
      <Hatch />
    </Frame>
  )
}
