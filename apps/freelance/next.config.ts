import type { NextConfig } from 'next'

// A static export served from the root of uveshmenpur-freelance.vercel.app.
const config: NextConfig = {
  output: 'export',
  agentRules: false,
  trailingSlash: false,
  images: { unoptimized: true },
  transpilePackages: ['@mosaic/content', '@mosaic/resume', '@mosaic/ui', '@mosaic/web'],
}

export default config
