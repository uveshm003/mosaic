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

test('a long list of points opens and folds again', async ({ page }) => {
  await page.goto('/')
  const more = page.getByRole('button', { name: /^Show \d+ more, / })
  test.skip((await more.count()) === 0, 'No list is long enough to fold')
  for (const name of await more.evaluateAll((all) => all.map((b) => b.ariaLabel ?? ''))) {
    const [, hidden, of] = /^Show (\d+) more, (.+)$/.exec(name) ?? []
    const button = page.getByRole('button', { name, exact: true })
    const points = page.locator(`[id="${(await button.getAttribute('aria-controls')) ?? ''}"] > li`)
    const all = await points.count()
    await expect(points.filter({ visible: true })).toHaveCount(all - Number(hidden))
    await button.click()
    await expect(points.filter({ visible: true })).toHaveCount(all)
    await page.getByRole('button', { name: `Show fewer, ${of ?? ''}`, exact: true }).click()
    await expect(points.filter({ visible: true })).toHaveCount(all - Number(hidden))
  }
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

test('the menu reaches every section and page it names', async ({ page }) => {
  await page.goto('/')
  const menu = page.getByRole('navigation', { name: 'Main' })
  const button = menu.getByRole('button', { name: 'Menu' })
  if (await button.isVisible()) await button.click()
  const links = await menu
    .getByRole('listitem')
    .getByRole('link')
    .evaluateAll((all) => [...new Set(all.map((a) => a.getAttribute('href') ?? ''))])
  expect(links.length).toBeGreaterThan(1)
  for (const href of links) {
    const [path = '/', id] = href.split('#')
    await page.goto(href)
    if (id) await expect(page.locator(`#${id}`)).toBeVisible()
    else expect(new URL(page.url()).pathname).toBe(path)
  }
})

test('on a phone the menu opens, closes and follows a link', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const menu = page.getByRole('navigation', { name: 'Main' })
  const button = menu.getByRole('button', { name: 'Menu' })
  const contact = menu.getByRole('link', { name: 'Contact' })
  await expect(contact).toBeHidden()
  await button.click()
  await expect(contact).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(contact).toBeHidden()
  await button.click()
  await contact.click()
  await expect(page).toHaveURL(/#contact$/)
  await expect(contact).toBeHidden()
})

test('the Open source page links every merged pull request', async ({ page }) => {
  test.skip(site !== 'flutter', 'The Flutter site')
  await page.goto('/')
  // The home page's paragraph comes from the CMS, and the seed data has none.
  const more = page.getByRole('link', { name: 'See all contributions' })
  if ((await more.count()) > 0) await more.click()
  else await page.goto('/open-source')
  await expect(page.getByRole('heading', { level: 1, name: 'Open source' })).toBeVisible()
  const all = page.getByRole('region', { name: 'All contributions' })
  expect(await all.locator('a[href*="/pull/"]').count()).toBeGreaterThan(50)
})
