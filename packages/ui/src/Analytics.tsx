/**
 * Cloudflare Web Analytics: no cookies, so no consent banner (spec: Hosting). GitHub Pages
 * isn't proxied through Cloudflare, so the beacon goes in the page. Nothing without a token.
 */
export function Analytics({ token }: { token: string | null | undefined }) {
  if (!token) return null
  return (
    <script
      defer
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={JSON.stringify({ token })}
    />
  )
}
