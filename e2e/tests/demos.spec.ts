import { readdirSync, existsSync } from 'node:fs'
import path from 'node:path'
import { expect, test } from '@playwright/test'

// The Flutter web demos, where they were built (the deploy builds them; CI's checks don't).
// Each must start without a single missing file: the crawl skips the demos, and a wrong base
// href or engine path otherwise shows up only as a blank frame.
const dist = path.join(import.meta.dirname, '..', '.dist')
const demos = ['demos', 'flutter/demos'].flatMap((folder) => {
  const dir = path.join(dist, folder)
  if (!existsSync(path.join(dir, 'engine'))) return []
  return readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && existsSync(path.join(dir, e.name, 'index.html')))
    .map((e) => `/${folder}/${e.name}/`)
})

// The deploy sets EXPECT_DEMOS, so a site that lost its demos fails instead of skipping.
test('the Flutter demos were built', () => {
  test.skip(!process.env.EXPECT_DEMOS, 'Only where the demos are built')
  expect(demos.length).toBeGreaterThan(0)
})

for (const demo of demos) {
  test(`${demo} starts with every file it asks for`, async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'One browser is enough')
    const missing: string[] = []
    page.on('response', (response) => {
      if (response.status() >= 400) missing.push(`${String(response.status())} ${response.url()}`)
    })
    page.on('requestfailed', (request) => missing.push(`failed ${request.url()}`))
    await page.goto(`${demo}index.html`, { waitUntil: 'networkidle' })
    // Flutter adds its view once the engine has loaded.
    await expect(page.locator('flutter-view, flt-glass-pane').first()).toBeAttached({
      timeout: 30_000,
    })
    expect(missing).toEqual([])
  })
}
