# 0004. One standalone site per portfolio, each on its own GitHub organization

Date: 2026-12-13
Status: Accepted, with its hosting superseded by ADR 0005: the sites are on Vercel at `uveshmenpur-<site>.vercel.app`, not on GitHub organizations. The rest stands. Since 2026-12-28 `uveshm003.github.io` is redirects only. It superseded ADR 0002's single Pages site.

## Context

Uvesh asked for every portfolio to stand on its own, with no hub page linking them, at an address of the form `uveshmenpur.<portfolio>`. That form needs a domain, and the ₹0 release rules out buying one (`uveshmenpur.flutter.com` isn't possible in any case: Google owns `flutter.com`). GitHub Pages gives each account or organization one root site at `<name>.github.io`, and organizations are free.

## Decision

- Each portfolio is its own Next.js app, its own static export, and its own Pages site at the root of a free organization:

  | Site       | Address                                   | App            |
  | ---------- | ----------------------------------------- | -------------- |
  | Flutter    | `https://uveshmenpur-flutter.github.io`   | `apps/flutter` |
  | Product    | `https://uveshmenpur-product.github.io`   | to come        |
  | Freelance  | `https://uveshmenpur-freelance.github.io` | to come        |
  | Full-stack | `https://uveshmenpur-fullstack.github.io` | to come        |
  | Brand      | `https://uveshmenpur-brand.github.io`     | `apps/brand`   |

- The sites don't link to each other. There is no hub.
- They share one design kit, `packages/web` (styles, components and content readers), and the one content snapshot. Each site reads its own profile and resume variant.
- The deploy workflow in this repo builds every site and pushes each export to its organization's `<org>.github.io` repo with that repo's own deploy key (`PAGES_DEPLOY_KEY_<SITE>`). A site whose key isn't set yet is built and tested, but not published.
- Until a site is live, its old path on `uveshm003.github.io` keeps working. After that, the old path becomes a redirect to the new address, and when every site has moved, `uveshm003.github.io` is redirects only.

## Consequences

- Every site has a root address, so root-only files (`robots.txt`, `sitemap.xml`, `404.html`, the favicon) belong to the site itself, and no `basePath` is needed.
- Five organizations to own: each needs Pages turned on for its `<org>.github.io` repo and a deploy key with write access. Uvesh creates the organizations; the rest is done with `gh`.
- Search engines see five separate sites. Each needs its own Search Console property.
- The contact Worker's CORS list grows by one origin per site that has a contact form.
- Pages' limits (1 GB per site, a soft 100 GB/month bandwidth) now apply per site.
- With a domain later, each organization's Pages site takes a custom subdomain such as `flutter.<domain>`, a DNS record and a `CNAME` file, without a rebuild of the others.
