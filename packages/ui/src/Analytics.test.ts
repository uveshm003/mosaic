import { describe, expect, it } from 'vitest'
import { Analytics } from './Analytics'

describe('Analytics', () => {
  it('renders nothing without a token', () => {
    expect(Analytics({ token: null })).toBeNull()
    expect(Analytics({ token: '' })).toBeNull()
  })

  it('loads the Cloudflare beacon with the token', () => {
    const element = Analytics({ token: 'abc123' })
    expect(element?.props).toMatchObject({
      defer: true,
      src: 'https://static.cloudflareinsights.com/beacon.min.js',
      'data-cf-beacon': '{"token":"abc123"}',
    })
  })
})
