import type { NextConfig } from 'next'

// A static export served from the root of uveshmenpur-brand.vercel.app. The combined site
// builds it again under /brand (BRAND_BASE_PATH) until that site is retired.
const basePath = process.env.BRAND_BASE_PATH || undefined

const config: NextConfig = {
  output: 'export',
  ...(basePath && { basePath }),
  agentRules: false,
  trailingSlash: false,
  images: { unoptimized: true },
  transpilePackages: ['@mosaic/content', '@mosaic/ui', '@mosaic/web'],
}

export default config
