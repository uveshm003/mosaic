import { expect, test } from '@playwright/test'
import { site } from './pages'

// The Product site's own sections: the journey map, the decision log, and teardowns labelled
// as independent analysis.
test.skip(site !== 'product', 'The Product site')

test('the journey map moves to the stage picked', async ({ page }) => {
  await page.goto('/')
  const journey = page.locator('#journey')
  test.skip((await journey.count()) === 0, 'No work has a journey')
  const stages = journey.getByRole('listitem').getByRole('button')
  await stages.nth(1).click()
  await expect(stages.nth(1)).toHaveAttribute('aria-current', 'step')
  await expect(journey.getByRole('slider', { name: 'Journey stage' })).toHaveValue('1')
})

test('a decision opens to show what was chosen', async ({ page }) => {
  await page.goto('/')
  const log = page.locator('#decisions')
  test.skip((await log.count()) === 0, 'No decisions yet')
  const first = log.getByRole('button', { expanded: true }).first()
  await expect(first).toBeVisible()
  await expect(log.getByText('(chosen)').first()).toBeAttached()
  await first.click()
  await expect(log.getByRole('button', { expanded: true })).toHaveCount(0)
})

test('teardowns say they are independent analysis', async ({ page }) => {
  const response = await page.goto('/blogs')
  const links = await page
    .locator('main a[href^="/blogs/"]')
    .evaluateAll((as) => [...new Set(as.map((a) => a.getAttribute('href') ?? ''))])
  test.skip(response?.status() === 404 || links.length === 0, 'No posts')
  for (const href of links) {
    await page.goto(href)
    const label = page.getByText(/^Independent analysis\. Not affiliated with /)
    if ((await label.count()) > 0) {
      await expect(label).toBeVisible()
      return
    }
  }
  test.skip(true, 'No teardowns or proposals')
})
