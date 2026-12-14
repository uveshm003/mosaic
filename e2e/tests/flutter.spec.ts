import { expect, test } from '@playwright/test'
import { site } from './pages'

// The Flutter site's own pages: the Lab. standalone.spec.ts covers what every site shares.
test.skip(site !== 'flutter', 'The Flutter site')

test('lab: the terminal answers and a demo waits to be run', async ({ page }) => {
  await page.goto('/lab/terminal')
  await page.getByRole('button', { name: 'help', exact: true }).click()
  await expect(page.getByRole('log', { name: 'Terminal output' })).toContainText('projects')

  await page.goto('/lab')
  await page.locator('a[href^="/lab/"]').first().click()
  await expect(page.getByRole('button', { name: /^Run / })).toBeVisible()
})
