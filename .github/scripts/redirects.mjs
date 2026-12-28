// Writes the redirect pages published to uveshm003.github.io, the old address of every site
// (ADR 0004). GitHub Pages can't send a 301, so each old path is a small page that forwards at
// once and names the new address as canonical.
//
//   node .github/scripts/redirects.mjs <out-dir>
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'

const out = process.argv[2]
if (!out) throw new Error('Usage: redirects.mjs <out-dir>')

const site = (name) => `https://uveshmenpur-${name}.vercel.app`
const flutter = site('flutter')
const fullstack = site('fullstack')
const product = site('product')
const freelance = site('freelance')
const brand = site('brand')

// Every page the old site had, by file name. Pages serves `a/b.html` at `/a/b`.
const pages = {
  'index.html': flutter,
  'flutter.html': flutter,
  'flutter/lab.html': `${flutter}/lab`,
  'fullstack.html': fullstack,
  'product.html': product,
  'freelance.html': freelance,
  'brand/index.html': brand,
  'brand/concepts.html': `${brand}/concepts`,
  'brand/concepts/speakup-campaign.html': `${brand}/concepts/speakup-campaign`,
  'brand/essays.html': `${brand}/essays`,
  'brand/essays/engineers-and-brand.html': `${brand}/essays/engineers-and-brand`,
  'brand/essays/starting-with-ideas.html': `${brand}/essays/starting-with-ideas`,
  // Anything else. Pages serves this with a 404 status.
  '404.html': flutter,
}
for (const slug of ['syncit', 'anchor', 'quickserve', 'speakup', 'odigo'])
  pages[`flutter/${slug}.html`] = `${flutter}/projects/${slug}`
for (const demo of ['animations', 'dashboard', 'state', 'game'])
  pages[`flutter/demos/${demo}/index.html`] = `${flutter}/lab/${demo}`
for (const slug of ['mosaic', 'atomic-dev-tools', 'quickserve'])
  pages[`fullstack/${slug}.html`] = `${fullstack}/projects/${slug}`
for (const slug of ['anchor', 'syncit', 'odigo', 'dasher', 'speakup', 'quickserve'])
  pages[`product/case-studies/${slug}.html`] = `${product}/projects/${slug}`

const html = (to) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Uvesh Menpur</title>
    <link rel="canonical" href="${to}" />
    <meta http-equiv="refresh" content="0; url=${to}" />
    <script>
      location.replace('${to}' + location.search + location.hash)
    </script>
  </head>
  <body>
    <p>This page has moved to <a href="${to}">${to.replace('https://', '')}</a>.</p>
  </body>
</html>
`

for (const [file, to] of Object.entries(pages)) {
  const path = join(out, file)
  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, html(to))
}
// Without this, Pages runs Jekyll.
await writeFile(join(out, '.nojekyll'), '')
console.log(`${Object.keys(pages).length} redirects written to ${out}`)
