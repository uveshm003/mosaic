import { expect, test } from '@playwright/test'
import { site } from './pages'

// The Product site's own section: decisions as labelled tables.
test.skip(site !== 'product', 'The Product site')

test('each product decision says what happened and how it ended', async ({ page }) => {
  await page.goto('/')
  const section = page.locator('#decisions')
  test.skip((await section.count()) === 0, 'No decisions yet')
  for (const table of await section.locator('dl').all()) {
    await expect(table.locator('dt').first()).toHaveText('Situation')
    await expect(table.locator('dt').last()).toHaveText('Result')
  }
})
