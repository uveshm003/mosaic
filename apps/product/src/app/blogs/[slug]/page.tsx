import { isEnabled, postFor } from '@mosaic/web/content'
import { PostDetail, postMetadata, postParams } from '@mosaic/web/views'
import { Canvases } from '../../../components/Canvases'
import { site } from '../../../lib/site'
import { analysisLabel } from '../../../lib/work'

interface Props {
  params: Promise<{ slug: string }>
}

export const generateStaticParams = () => postParams(site)
export const dynamicParams = false

export async function generateMetadata({ params }: Props) {
  return postMetadata(site, (await params).slug)
}

export default async function Post({ params }: Props) {
  const { slug } = await params
  const post = isEnabled(site.key) ? postFor(site.key, slug) : null
  return (
    <PostDetail
      site={site}
      slug={slug}
      label={post ? analysisLabel(post.type, post.subject) : null}
      extra={<Canvases canvas={post?.canvas ?? null} />}
    />
  )
}
