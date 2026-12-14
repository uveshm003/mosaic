import { expect, test } from '@playwright/test'
import { site } from './pages'

// The Full-stack site's own sections: the architecture tracer and the demo admin.
test.skip(site !== 'fullstack', 'The Full-stack site')

test('architecture: a request can be sent and stepped through', async ({ page }) => {
  await page.goto('/')
  const diagram = page.locator('#architecture')
  // Production content has a diagram; seed data may not.
  test.skip((await diagram.count()) === 0, 'No project has a diagram')
  const trace = diagram.getByRole('list', { name: 'Request trace' })
  await diagram.getByRole('button', { name: 'Step through the request' }).click()
  await expect(trace.locator('[aria-current="step"]')).toHaveCount(1)
  await expect(diagram.locator('[aria-live="polite"]')).toContainText('hop 1/')
})

test('demo admin: the reviewer sign-in and a link to the admin', async ({ page }) => {
  await page.goto('/')
  const demo = page.locator('#demo')
  test.skip((await demo.count()) === 0, 'No demo admin is set')
  await expect(demo).toContainText('reviewer@example.com')
  await expect(demo.getByRole('link', { name: /Open the demo admin/ })).toHaveAttribute(
    'href',
    /\/admin$/,
  )
})
