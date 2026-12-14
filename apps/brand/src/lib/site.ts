// The brand's own address. The combined site builds it under /brand until it's retired.
const underHub = Boolean(process.env.BRAND_BASE_PATH)

export const BRAND_URL = underHub
  ? 'https://uveshm003.github.io/brand'
  : 'https://uveshmenpur-brand.vercel.app'

/** The feed's path. Plain links don't get the base path Next adds to its own. */
export const rssPath = `${process.env.BRAND_BASE_PATH ?? ''}/rss.xml`

export const tagline = 'Brands, campaigns and the thinking behind them.'
