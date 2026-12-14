import { ProjectDetail, projectMetadata, projectParams } from '@mosaic/web/views'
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
  return <ProjectDetail site={site} slug={(await params).slug} />
}
