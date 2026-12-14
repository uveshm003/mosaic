import { expect, test } from '@playwright/test'
import { site } from './pages'

// The Freelance site's own sections: services, and a way to start a project.
test.skip(site !== 'freelance', 'The Freelance site')

test('services are listed and the nav reaches the enquiry', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#services h3').first()).toBeVisible()
  await expect(page.locator('a[href="/#contact"]').first()).toBeAttached()
  await page.goto('/#contact')
  await expect(page.locator('#contact')).toBeInViewport()
})

test('the enquiry asks for a name, an email and a message', async ({ page }) => {
  await page.goto('/')
  const contact = page.locator('#contact')
  const form = contact.locator('form')
  // Builds without a contact endpoint offer the email address instead.
  if ((await form.count()) === 0) {
    await expect(contact.getByRole('link', { name: /^Email / })).toBeVisible()
    return
  }
  await expect(form.getByLabel('Your name')).toHaveAttribute('required', '')
  await expect(form.getByLabel('Email')).toHaveAttribute('type', 'email')
  await expect(form.getByLabel('Tell me about it')).toHaveAttribute('required', '')
  await expect(form.getByRole('button', { name: 'Start the conversation' })).toBeVisible()
})
