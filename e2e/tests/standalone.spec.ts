import { expect, test } from '@playwright/test'
import { site } from './pages'

// Every standalone site's smoke test: it loads, it links onward, and its interactions work.
test.skip(site === 'hub', 'A standalone site')

test('home: the hero, a filterable stack, and projects that open a case study', async ({
  page,
}) => {
  test.skip(site === 'brand', 'The brand has no stack or projects; brand.spec.ts covers its home')
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible()

  // The filters show only when skills span more than one area (the seed data has one).
  const filters = page.getByRole('group', { name: 'Filter by area' })
  if ((await filters.count()) > 0) {
    const chips = filters.locator('xpath=following-sibling::ul[1]/li')
    const all = await chips.count()
    await filters.getByRole('button').nth(1).click()
    await expect(filters.getByRole('button').nth(1)).toHaveAttribute('aria-pressed', 'true')
    await expect.poll(() => chips.count()).toBeLessThan(all)
  }

  // A site's projects show once it has some (production Freelance has none yet).
  const viewAll = page.getByRole('link', { name: 'View All' })
  if ((await viewAll.count()) === 0) return
  await viewAll.first().click()
  await expect(page).toHaveURL(/\/projects$/)
  await page.locator('article a[href^="/projects/"]').first().click()
  await expect(page).toHaveURL(/\/projects\/[^/]+$/)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})

test('the theme toggle switches to dark and remembers it', async ({ page }) => {
  await page.goto('/')
  const html = page.locator('html')
  const wasDark = ((await html.getAttribute('class')) ?? '').includes('dark')
  await page.getByRole('button', { name: 'Toggle dark theme' }).first().click()
  await expect(html).toHaveClass(wasDark ? /^(?!.*\bdark\b)/ : /\bdark\b/)
  await page.reload()
  await expect(html).toHaveClass(wasDark ? /^(?!.*\bdark\b)/ : /\bdark\b/)
})

test('resume: facts, the document and a print button', async ({ page }) => {
  const response = await page.goto('/resume')
  // The Freelance site has no resume.
  test.skip(response?.status() === 404, 'No resume on this site')
  await expect(page.getByRole('button', { name: 'Download CV' })).toBeVisible()
  await expect(page.locator('#resume')).toContainText('Experience')
})
