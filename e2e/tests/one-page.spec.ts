import { expect, test } from '@playwright/test'
import { site } from './pages'

// The one-page sites (packages/web/src/views/OnePage.tsx).
test.skip(site !== 'flutter' && site !== 'product', 'The Flutter and Product sites')

test('a product opens for its details', async ({ page }) => {
  await page.goto('/')
  const first = page.locator('#products details').first()
  test.skip((await first.count()) === 0, 'No products yet')
  await first.locator('summary').click()
  await expect(first).toHaveAttribute('open', '')
  await expect(first.getByText(/^Built with /)).toBeVisible()
})

test('picking a platform dims the products without it', async ({ page }) => {
  await page.goto('/')
  const filter = page.getByRole('group', { name: 'Filter by platform' })
  test.skip((await filter.count()) === 0, 'Every product runs on the same platform')
  const dimmed = page.locator('#products [data-dimmed]')
  const shown = page.locator('#products details:not([data-dimmed])')
  for (const button of (await filter.getByRole('button').all()).slice(1)) {
    await button.click()
    await expect(button).toHaveAttribute('aria-pressed', 'true')
    const platform = (await button.textContent()) ?? ''
    for (const summary of await shown.locator('summary').all())
      await expect(summary).toContainText(platform)
  }
  await filter.getByRole('button', { name: 'All' }).click()
  await expect(dimmed).toHaveCount(0)
})

test('the resume is a PDF this site serves', async ({ page, request }) => {
  await page.goto('/')
  const href = await page.getByRole('link', { name: 'Resume' }).getAttribute('href')
  const response = await request.get(href ?? '')
  expect(response.status()).toBe(200)
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-')
})

test('project videos and screenshots load, and nothing plays by itself', async ({
  page,
  request,
}) => {
  await page.goto('/')
  const videos = page.locator('#projects video')
  test.skip((await videos.count()) === 0, 'No recorded projects yet')
  for (const video of await videos.all()) {
    await expect(video).toBeVisible()
    await expect(video).toHaveJSProperty('paused', true)
    const src = (await video.locator('source').getAttribute('src')) ?? ''
    expect((await request.get(src)).status(), src).toBe(200)
    const poster = (await video.getAttribute('poster')) ?? ''
    expect((await request.get(poster)).status(), poster).toBe(200)
  }
  for (const image of await page.locator('#projects img').all()) {
    await image.scrollIntoViewIfNeeded()
    await expect(image).not.toHaveJSProperty('naturalWidth', 0)
  }
})
