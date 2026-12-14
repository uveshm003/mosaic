// The brand's own address. The combined site builds it under /brand until it's retired.
const underHub = Boolean(process.env.BRAND_BASE_PATH)

export const BRAND_URL = underHub
  ? 'https://uveshm003.github.io/brand'
  : 'https://uveshmenpur-brand.vercel.app'

/** The feed's path. Plain links don't get the base path Next adds to its own. */
export const rssPath = `${process.env.BRAND_BASE_PATH ?? ''}/rss.xml`

export const tagline = 'Brands, campaigns and the thinking behind them.'

/** The line under the name, as a portfolio has its role. */
export const role = 'Brands, campaigns and advertising'

/** The footer line every site shares. */
export const footer = 'Built with Next.js, shipped from Ahmedabad.'

/**
 * The site name and social image every page shares. A page that sets its own openGraph
 * replaces the layout's rather than merging into it, so it spreads this in.
 */
export const openGraphBase = (name: string) => ({
  siteName: name,
  images: [{ url: '/og.png', width: 1200, height: 630, alt: `${name}: ${role}` }],
})
