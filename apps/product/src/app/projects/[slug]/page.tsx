import { isEnabled, projectFor } from '@mosaic/web/content'
import { ProjectDetail, projectMetadata, projectParams } from '@mosaic/web/views'
import { Canvases } from '../../../components/Canvases'
import { site } from '../../../lib/site'

interface Props {
  params: Promise<{ slug: string }>
}

export const generateStaticParams = () => projectParams(site)
export const dynamicParams = false

export async function generateMetadata({ params }: Props) {
  return projectMetadata(site, (await params).slug)
}

export default async function Project({ params }: Props) {
  const { slug } = await params
  // A build without content renders the placeholder path as not found; read nothing first.
  const canvas = isEnabled(site.key) ? (projectFor(site.key, slug)?.canvas ?? null) : null
  return <ProjectDetail site={site} slug={slug} extra={<Canvases canvas={canvas} />} />
}
