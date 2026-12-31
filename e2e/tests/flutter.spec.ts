import { existsSync } from 'node:fs'
import path from 'node:path'
import { expect, test } from '@playwright/test'
import { site } from './pages'

// The Flutter site's own pages: the Lab. standalone.spec.ts covers what every site shares.
test.skip(site !== 'flutter', 'The Flutter site')

const built = existsSync(path.join(import.meta.dirname, '../.dist/demos/playground/index.html'))

test('lab: the playground and the demos wait to be run', async ({ page }) => {
  await page.goto('/lab')
  await expect(page.getByRole('button', { name: 'Open the playground' })).toBeVisible()
  await expect(page.locator('iframe')).toHaveCount(0)
  await page.locator('a[href^="/lab/"]').first().click()
  await expect(page.getByRole('button', { name: /^Run / })).toBeVisible()
})

test('lab: a link opens the playground there, and the page follows it', async ({ page }) => {
  test.skip(!built, 'Only where the demos are built')
  test.setTimeout(90_000)
  await page.goto('/lab#button?kind=TextButton')
  const loading = page.getByText('Loading Flutter')
  await expect(loading).toBeVisible()
  await expect(loading).toBeHidden({ timeout: 60_000 })

  await page.getByRole('button', { name: 'Draw a flower' }).click()
  await expect(page).toHaveURL(/#rose\?/)
})
