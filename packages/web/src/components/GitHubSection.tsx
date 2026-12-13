import { ArrowUpRight } from 'lucide-react'
import { contributions } from '../github'
import { GitHubIcon } from './brand-icons'
import { Contributions } from './Contributions'

/**
 * "GitHub Contributions": the heatmap, read from GitHub at build time. Renders nothing when
 * GitHub can't be reached, so a build never fails on it.
 */
export async function GitHubSection({
  login,
  caption = 'Shipping something, most days.',
}: {
  login: string
  caption?: string
}) {
  const data = await contributions(login)
  if (!data) return null
  return (
    <section id="github" aria-labelledby="github-title" className="w-full py-2">
      <div className="w-full border-b-2 border-dashed border-border px-2 md:px-4">
        <div className="flex flex-wrap items-start justify-between gap-3 py-4">
          <div className="flex gap-2">
            <span aria-hidden className="flex size-12 items-center justify-center">
              <GitHubIcon className="size-7" />
            </span>
            <div className="flex flex-col justify-center">
              <h2 id="github-title" className="text-lg leading-normal font-medium tracking-tight">
                GitHub Contributions
              </h2>
              <p className="text-xs text-muted-foreground">{caption}</p>
            </div>
          </div>
          <a
            href={`https://github.com/${login}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-auto ml-auto hidden h-fit w-fit items-center gap-1 pb-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary md:flex"
          >
            @{login}
            <ArrowUpRight className="size-3" />
          </a>
        </div>
      </div>
      <div className="overflow-hidden px-2 py-4">
        <Contributions data={data} login={login} />
      </div>
    </section>
  )
}
