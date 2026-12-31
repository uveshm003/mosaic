import { expect, test } from '@playwright/test'
import { site } from './pages'

// The one-page sites (packages/web/src/views/OnePage.tsx).
test.skip(site !== 'flutter' && site !== 'product', 'The Flutter and Product sites')

test('every product shows its details without a click', async ({ page }) => {
  await page.goto('/')
  const products = page.locator('#products article')
  test.skip((await products.count()) === 0, 'No products yet')
  for (const product of await products.all())
    await expect(product.getByRole('list', { name: 'Built with' })).toBeVisible()
})

test('picking a platform leaves only the products on it', async ({ page }) => {
  await page.goto('/')
  const filter = page.getByRole('group', { name: 'Filter by platform' })
  test.skip((await filter.count()) === 0, 'Every product runs on the same platform')
  const products = page.locator('#products article')
  const all = await products.count()
  for (const button of (await filter.getByRole('button').all()).slice(1)) {
    await button.click()
    await expect(button).toHaveAttribute('aria-pressed', 'true')
    const platform = (await button.textContent()) ?? ''
    for (const product of await products.all())
      await expect(product.getByRole('list', { name: 'Platforms' })).toContainText(platform)
  }
  await filter.getByRole('button', { name: 'All' }).click()
  await expect(products).toHaveCount(all)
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
