import { PostDetail, postMetadata, postParams } from '@mosaic/web/views'
import { site } from '../../../lib/site'

interface Props {
  params: Promise<{ slug: string }>
}

export const generateStaticParams = () => postParams(site)
export const dynamicParams = false

export async function generateMetadata({ params }: Props) {
  return postMetadata(site, (await params).slug)
}

export default async function Post({ params }: Props) {
  return <PostDetail site={site} slug={(await params).slug} />
}
