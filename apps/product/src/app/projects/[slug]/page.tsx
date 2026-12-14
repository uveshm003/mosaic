import { projectFor } from '@mosaic/web/content'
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
  const canvas = projectFor(site.key, slug)?.canvas ?? null
  return <ProjectDetail site={site} slug={slug} extra={<Canvases canvas={canvas} />} />
}
