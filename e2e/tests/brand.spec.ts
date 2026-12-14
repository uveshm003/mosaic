import { expect, test } from '@playwright/test'
import { site } from './pages'

// The Brand site: posts filter by format, concepts say they are concepts, the site stays out
// of search, and the RSS feed is valid.
test.skip(site !== 'brand', 'The Brand site')

test('posts filter by format and open with their label', async ({ page }) => {
  await page.goto('/')
  const cards = page.locator('#wall li')
  const all = await cards.count()
  test.skip(all === 0, 'No posts yet')
  const filters = page.getByRole('group', { name: 'Filter by format' })
  if ((await filters.count()) > 0) {
    await filters.getByRole('button').nth(1).click()
    await expect(filters.getByRole('button').nth(1)).toHaveAttribute('aria-pressed', 'true')
    await expect.poll(() => cards.count()).toBeLessThanOrEqual(all)
  }
  await page.goto('/concepts')
  if (
    page.url().endsWith('/concepts') &&
    (await page.locator('#main a[href^="/concepts/"]').count()) > 0
  ) {
    await page.locator('#main a[href^="/concepts/"]').first().click()
    await expect(
      page.locator('article header').getByText('Concept, not commissioned work.'),
    ).toBeVisible()
  }
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex/)
})

test('the RSS feed is valid', async ({ request }) => {
  const rss = await request.get('/rss.xml')
  expect(rss.ok()).toBe(true)
  expect(await rss.text()).toMatch(/^<\?xml[\s\S]*<rss version="2.0"/)
})
