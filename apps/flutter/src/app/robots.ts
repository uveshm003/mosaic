import { robotsFor } from '@mosaic/web/site'
import { site } from '../lib/site'

export const dynamic = 'force-static'

export default function robots() {
  return robotsFor(site)
}
