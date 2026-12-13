import type { NextConfig } from 'next'

// A static export served from the root of uveshmenpur-flutter.github.io.
const config: NextConfig = {
  output: 'export',
  agentRules: false,
  trailingSlash: false,
  images: { unoptimized: true },
  transpilePackages: ['@mosaic/content', '@mosaic/resume', '@mosaic/ui', '@mosaic/web'],
}

export default config
