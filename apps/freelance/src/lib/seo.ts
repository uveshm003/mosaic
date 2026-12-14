import { pageMetadata as forSite, type PageMeta } from '@mosaic/web/site'
import { site } from './site'

/** Title, description, canonical URL and link-preview tags for one page. */
export const pageMetadata = (meta: PageMeta) => forSite(site, meta)
