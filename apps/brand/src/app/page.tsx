import { Frame, Hatch, Hero, Intro, Rule, Section, SocialRow, Talk } from '@mosaic/web'
import { getSnapshot as kitSnapshot, me } from '@mosaic/web/content'
import { ListOrdered, Newspaper, Play } from 'lucide-react'
import Link from 'next/link'
import { PostWall } from '../components/PostWall'
import { YouTubeFacade } from '../components/YouTubeFacade'
import {
  allSeries,
  brandPosts,
  displayTitle,
  postPath,
  typeLabel,
  typesWithPosts,
} from '../lib/content'
import { role, rssPath } from '../lib/site'
import { toCard } from '../lib/view'

// The brand's front page: who it is, every post by format, the series and the latest video.
export default function Home() {
  const person = kitSnapshot() ? me() : null
  const posts = brandPosts()
  const formats = typesWithPosts(posts)
  const series = allSeries(posts)
  const video = posts.find((p) => p.type === 'video' && p.youtubeUrl)
  const count = (n: number, one: string, many: string) => `${String(n)} ${n === 1 ? one : many}`

  return (
    <Frame>
      <Rule />
      {person && (
        <>
          <Intro
            name={person.name}
            role={role}
            location={person.location}
            avatar={person.avatar}
            email={person.email}
          />
          <Rule />
        </>
      )}
      <div className="w-full bg-background">
        <Hero
          status="Notes on positioning, naming and advertising"
          headline="Brands are promises, kept in public."
          badges={[
            { label: count(posts.length, 'post', 'posts'), tone: 'plain', icon: 'sparkles' },
            ...(formats.length > 1
              ? [
                  {
                    label: count(formats.length, 'format', 'formats'),
                    tone: 'plain' as const,
                    icon: null,
                  },
                ]
              : []),
            ...(series.length > 0
              ? [
                  {
                    label: count(series.length, 'series', 'series'),
                    tone: 'plain' as const,
                    icon: null,
                  },
                ]
              : []),
          ]}
        >
          Analyses of brands that get it right, speculative campaign concepts, and the books behind
          the thinking.
        </Hero>
        <Talk
          title="Working on a brand? Let’s talk."
          text="Email me or DM on LinkedIn."
          email={person?.email ?? null}
          subject="About your brand"
          linkedin={person?.linkedin ?? null}
        />
      </div>
      <SocialRow
        github={person?.github ?? null}
        linkedin={person?.linkedin ?? null}
        resume={null}
      />
      <Hatch />

      <Section
        id="posts"
        icon={<Newspaper />}
        title="Posts"
        caption={formats.length > 1 ? 'Newest first. Pick a format to filter.' : 'Newest first.'}
        link={{ href: rssPath, label: 'RSS' }}
      >
        {posts.length > 0 ? (
          <PostWall
            formats={formats.map((t) => ({ type: t, label: typeLabel[t] }))}
            posts={posts.map(toCard)}
          />
        ) : (
          <p className="w-full px-6 py-8 text-sm text-muted-foreground">
            The first posts are on their way.
          </p>
        )}
      </Section>

      {series.length > 0 && (
        <>
          <Hatch />
          <Section
            id="series"
            icon={<ListOrdered />}
            title="In series"
            caption="Read them in order."
            link={null}
          >
            <div className="grid w-full grid-cols-1 md:grid-cols-2">
              {series.map((s, i) => (
                <div
                  key={s.slug}
                  className={`px-6 py-5 ${i % 2 === 0 ? 'md:border-r-2' : ''} border-b-2 border-dashed border-border`}
                >
                  <h3 className="text-base font-semibold">
                    <Link
                      href={`/series/${s.slug}`}
                      className="hover:underline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      {displayTitle(s.name)}
                    </Link>
                  </h3>
                  <ol className="mt-2 space-y-1 text-sm text-muted-foreground">
                    {s.posts.map((p, n) => (
                      <li key={p.id}>
                        <Link
                          href={postPath(p)}
                          className="hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
                        >
                          {n + 1}. {displayTitle(p.title)}
                        </Link>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </Section>
        </>
      )}

      {video?.youtubeUrl && (
        <>
          <Hatch />
          <Section
            id="watch"
            icon={<Play />}
            title="Watch"
            caption={displayTitle(video.title)}
            link={{ href: postPath(video), label: 'notes' }}
          >
            <div className="w-full px-4 py-4 sm:px-6">
              <YouTubeFacade
                url={video.youtubeUrl}
                title={displayTitle(video.title)}
                className="rounded-md border border-border"
              />
            </div>
          </Section>
        </>
      )}
      <Hatch />
    </Frame>
  )
}
