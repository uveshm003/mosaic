import { expect, test } from '@playwright/test'
import { site } from './pages'

// The Flutter site's smoke test: it loads, it links onward, and its interactions work.
test.skip(site !== 'flutter', 'The Flutter site')

test('home: the hero, a filterable stack, and projects that open a case study', async ({
  page,
}) => {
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

  await page.getByRole('link', { name: 'View All' }).first().click()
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

test('lab: the terminal answers and a demo waits to be run', async ({ page }) => {
  await page.goto('/lab/terminal')
  await page.getByRole('button', { name: 'help', exact: true }).click()
  await expect(page.getByRole('log', { name: 'Terminal output' })).toContainText('projects')

  await page.goto('/lab')
  await page.locator('a[href^="/lab/"]').first().click()
  await expect(page.getByRole('button', { name: /^Run / })).toBeVisible()
})

test('resume: facts, the document and a print button', async ({ page }) => {
  await page.goto('/resume')
  await expect(page.getByRole('button', { name: 'Download CV' })).toBeVisible()
  await expect(page.locator('#resume')).toContainText('Experience')
})
