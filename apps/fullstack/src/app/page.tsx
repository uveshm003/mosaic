import { demoReviewer } from '@mosaic/content'
import { ActionLink, Frame, Hatch, Section } from '@mosaic/web'
import { getSnapshot, isEnabled, projectsFor } from '@mosaic/web/content'
import {
  BlogsSection,
  ExperienceSection,
  GitHubBlock,
  HomeTop,
  ProjectsSection,
  StackSection,
} from '@mosaic/web/views'
import { LayoutDashboard, Network } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArchitectureDiagram } from '../components/ArchitectureDiagram'
import { pageMetadata } from '../lib/seo'
import { site } from '../lib/site'

export function generateMetadata(): Metadata {
  return pageMetadata({ title: null, path: '/' })
}

// The admin answers at /admin; its root is a 404. Keeps any path the address has, and leaves
// the section out when the admin's value isn't a full address, rather than failing the build.
function adminUrl(root: string | null | undefined): string | null {
  if (!root) return null
  try {
    const url = new URL(root)
    url.pathname = `${url.pathname.replace(/\/+$/, '').replace(/\/admin$/, '')}/admin`
    return url.href
  } catch {
    return null
  }
}

export default function Home() {
  if (!isEnabled(site.key)) notFound()
  // The first project with a diagram shows how it fits together.
  const featured = projectsFor(site.key).find((p) => p.architecture)
  const demo = adminUrl(getSnapshot()?.globals.profiles.fullstack?.demoAdminUrl)

  return (
    <Frame>
      <HomeTop site={site} />
      <StackSection site={site} first />
      <ExperienceSection site={site} />
      <ProjectsSection site={site} />

      {featured?.architecture && (
        <>
          <Hatch />
          <Section
            id="architecture"
            icon={<Network />}
            title={`How ${featured.title.split(':')[0] ?? featured.title} fits together`}
            caption="Send a request through it, or step hop by hop."
            link={{ href: `/projects/${featured.slug}`, label: 'case study' }}
          >
            <div className="w-full px-4 py-4 sm:px-6">
              <ArchitectureDiagram architecture={featured.architecture} title={featured.slug} />
            </div>
          </Section>
        </>
      )}

      {demo && (
        <>
          <Hatch />
          <Section
            id="demo"
            icon={<LayoutDashboard />}
            title="Demo admin"
            caption="The admin behind my sites, with demo data that resets every night. Sign in as a read-only reviewer."
            link={null}
          >
            <div className="flex w-full flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <dl className="grid grid-cols-[5.5rem_1fr] gap-y-1 font-mono text-xs">
                <dt className="text-muted-foreground">email</dt>
                <dd className="select-all">{demoReviewer.email}</dd>
                <dt className="text-muted-foreground">password</dt>
                <dd className="select-all">{demoReviewer.password}</dd>
              </dl>
              <ActionLink href={demo}>Open the demo admin</ActionLink>
            </div>
          </Section>
        </>
      )}

      <GitHubBlock />
      <BlogsSection site={site} />
      <Hatch />
    </Frame>
  )
}
