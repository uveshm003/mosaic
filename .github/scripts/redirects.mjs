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
const product = site('product')

// Every page the old site had, by file name. Pages serves `a/b.html` at `/a/b`. The Full-stack,
// Freelance and Brand sites are offline (ADR 0006), so their pages go to the Flutter site, and
// each project is now a row on its site's one page.
const pages = {
  'index.html': flutter,
  'flutter.html': flutter,
  'flutter/lab.html': `${flutter}/lab`,
  'fullstack.html': flutter,
  'product.html': product,
  'freelance.html': flutter,
  'brand/index.html': flutter,
  'brand/concepts.html': flutter,
  'brand/concepts/speakup-campaign.html': flutter,
  'brand/essays.html': flutter,
  'brand/essays/engineers-and-brand.html': flutter,
  'brand/essays/starting-with-ideas.html': flutter,
  // Anything else. Pages serves this with a 404 status.
  '404.html': flutter,
}
for (const slug of ['syncit', 'anchor', 'quickserve', 'speakup', 'odigo'])
  pages[`flutter/${slug}.html`] = flutter
for (const demo of ['animations', 'state'])
  // In the playground now.
  pages[`flutter/demos/${demo}/index.html`] = `${flutter}/lab`
for (const demo of ['dashboard', 'game'])
  pages[`flutter/demos/${demo}/index.html`] = `${flutter}/lab/${demo}`
for (const slug of ['mosaic', 'atomic-dev-tools', 'quickserve'])
  pages[`fullstack/${slug}.html`] = flutter
for (const slug of ['anchor', 'syncit', 'odigo', 'dasher', 'speakup', 'quickserve'])
  pages[`product/case-studies/${slug}.html`] = product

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
