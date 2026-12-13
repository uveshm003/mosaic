# 0005. Host the standalone sites on Vercel

Date: 2026-12-14
Status: Accepted. Supersedes ADR 0004's hosting (one GitHub organization per site). The rest of ADR 0004 stands: separate apps, no hub, one shared kit.

## Context

- ADR 0004 put each site at the root of its own GitHub organization. Uvesh didn't want five organizations added to his GitHub.
- Cloudflare Pages (`*.pages.dev`) was tried next and tested with a preview deployment. On Uvesh's internet connection every `*.pages.dev` name is cut off as the connection starts, while the same Cloudflare address serves other names: a block by name. Visitors on the same ISP in India, the Flutter site's main audience, couldn't open the sites. `*.workers.dev` and `*.vercel.app` are reachable.
- Uvesh suggested Vercel, which already hosts the demo admin and the media.

## Decision

- Each standalone site is a project on the existing Vercel Hobby account, served at `https://uveshmenpur-<site>.vercel.app`:

  | Site       | Address                                    | App            |
  | ---------- | ------------------------------------------ | -------------- |
  | Flutter    | `https://uveshmenpur-flutter.vercel.app`   | `apps/flutter` |
  | Product    | `https://uveshmenpur-product.vercel.app`   | to come        |
  | Freelance  | `https://uveshmenpur-freelance.vercel.app` | to come        |
  | Full-stack | `https://uveshmenpur-fullstack.vercel.app` | to come        |
  | Brand      | `https://uveshmenpur-brand.vercel.app`     | `apps/brand`   |

- The deploy workflow builds and checks each site as before, then uploads its static export with `vercel deploy --prod` (a pinned CLI), using a `VERCEL_TOKEN` secret (read from the environment, never passed as an argument) and the `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID_<SITE>` repository variables. If the token is set but an ID is missing, the step fails instead of letting the CLI create a new project. Nothing is built on Vercel.
- Each site ships a `vercel.json` that pins the project settings (no framework, install or build; the upload is the site), so dashboard settings can't change what's served. It also sets clean URLs (`/projects/syncit` serves `projects/syncit.html`, and `.html` addresses redirect), no trailing slash, basic security headers, and year-long caching for `/_next/static`.

## Consequences

- Vercel's Hobby plan is for non-commercial personal use. A personal portfolio fits, which covers the Flutter, Product, Full-stack and Brand sites while the brand sells nothing. The Freelance site advertises paid work, so its host is decided when it's built: GitHub Pages under `uveshm003.github.io`, or a paid plan.
- The Hobby limits (about 100 GB of transfer a month and 100 deployments a day) are shared with the demo admin. They are far above what the sites need, a daily deploy per site included.
- Unlike GitHub Pages, Vercel sets response headers.
- Exported pages that only render not-found are removed after the build, so Vercel answers with the site's 404.html and a real 404.
- With a domain later, each project takes a subdomain such as `flutter.<domain>` in its Vercel settings, without a rebuild.
- The first deployment of a new Vercel project goes to production. Always publish through the deploy workflow, never by hand, so production gets only checked builds.
