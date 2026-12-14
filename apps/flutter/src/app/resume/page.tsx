import { ResumeView, resumeMetadata } from '@mosaic/web/views'
import { site } from '../../lib/site'

export const metadata = resumeMetadata(site)

export default function Resume() {
  return <ResumeView site={site} />
}
