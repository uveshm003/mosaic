# Mosaic

My portfolio platform, live at **[uveshmenpur-flutter.vercel.app](https://uveshmenpur-flutter.vercel.app)**. Four portfolios (Flutter, Product, Freelance and Full-stack), each a site of its own with its own design, plus a separate brand site. One monorepo builds all of them.

| Flutter                                                                                      | Full-stack                                                                                          |
| -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| [![Flutter portfolio](docs/screenshots/flutter.jpg)](https://uveshmenpur-flutter.vercel.app) | [![Full-stack portfolio](docs/screenshots/fullstack.jpg)](https://uveshmenpur-fullstack.vercel.app) |
| **Product**                                                                                  | **Freelance**                                                                                       |
| [![Product portfolio](docs/screenshots/product.jpg)](https://uveshmenpur-product.vercel.app) | [![Freelance portfolio](docs/screenshots/freelance.jpg)](https://uveshmenpur-freelance.vercel.app)  |
| **Brand**                                                                                    |                                                                                                     |
| [![Brand site](docs/screenshots/brand.jpg)](https://uveshmenpur-brand.vercel.app)            |                                                                                                     |

## What's interesting here

- **Five designs, one codebase.** Each portfolio is a Next.js route group with its own fonts, theme tokens, motion and component variants, on top of shared unstyled primitives (`packages/ui`, `packages/tokens`).
- **Edited in a CMS, served as static files.** Content is written in a local Payload admin backed by Postgres. CI exports the published content to a JSON snapshot and builds every site as a static export for Vercel, so nothing runs on a server in production. A production build refuses a snapshot that contains seed data or drafts.
- **Schema changes are guarded.** Development syncs the schema from code; production changes only through migrations. CI fails when the schema changes without a migration, or when the generated Payload files drift.
- **A contact form with no app server.** A Cloudflare Worker checks the origin, validates with Zod, drops honeypot hits and verifies Turnstile, then inserts as an insert-only database role and sends one notification email with every value HTML-escaped.
- **Tested end to end, with budgets.** Every pull request builds both sites from seed data, assembles them like the deploy, then crawls and smoke-tests every portfolio with Playwright. Every page is checked against WCAG 2.2 AA with axe in light and dark, tabbed through for a visible focus ring, checked for no motion when reduced motion is asked for, and held to a 150 KB script budget, and Lighthouse runs on every page template. The deploy runs the same checks on the real content before it publishes. The Flutter web demos in the Flutter portfolio's demo lab are analyzed, tested and built in CI too.

```mermaid
flowchart LR
    Admin["Payload admin (local)"] --> DB[("Postgres")]
    DB -- "export in CI" --> Snapshot["Content snapshot"]
    Snapshot --> Site["apps/flutter, product, freelance, fullstack<br/>Next.js static export"]
    Snapshot --> Brand["apps/brand<br/>Next.js static export"]
    Site --> Vercel["Vercel"]
    Brand --> Vercel
    Vercel -- "contact form" --> Worker["Cloudflare Worker"]
    Worker --> DB
    Worker --> Email["Notification email"]
```

The full design is in [docs/SPEC.md](docs/SPEC.md), with decisions in [docs/decisions](docs/decisions), progress in [docs/checkpoints.md](docs/checkpoints.md) and the platform's own [case study](docs/case-studies/mosaic.md).

## Development

The rest of this README covers working on the repository.

### Layout

| Path               | What                                                           |
| ------------------ | -------------------------------------------------------------- |
| `apps/site`        | Personal site: root page and profiles (Next.js static export)  |
| `apps/flutter`     | Standalone Flutter site, `uveshmenpur-flutter.vercel.app`      |
| `apps/fullstack`   | Standalone Full-stack site, `uveshmenpur-fullstack.vercel.app` |
| `apps/product`     | Standalone Product site, `uveshmenpur-product.vercel.app`      |
| `apps/freelance`   | Standalone Freelance site, `uveshmenpur-freelance.vercel.app`  |
| `apps/brand`       | Standalone Brand site, `uveshmenpur-brand.vercel.app`          |
| `apps/cms`         | Payload admin (Phase 1)                                        |
| `workers/contact`  | Contact form Worker                                            |
| `demos/flutter`    | Flutter web demos (Phase 2)                                    |
| `packages/content` | Collections, schemas and the content snapshot                  |
| `packages/ui`      | Unstyled primitives shared by both sites                       |
| `packages/web`     | The standalone sites' design kit and content readers           |
| `packages/tokens`  | Theme tokens per profile and for the brand                     |
| `packages/seed`    | Seed data and purge                                            |
| `packages/resume`  | Resume export                                                  |
| `packages/config`  | Shared TypeScript and ESLint config                            |

### Commands

Requires Node 26 (`.nvmrc`) and pnpm 12 (`npm install -g pnpm`; it switches itself to the `packageManager` version).

```sh
pnpm install
pnpm build          # build every app
pnpm lint
pnpm typecheck
pnpm test
pnpm format         # Prettier
pnpm --filter @mosaic/site dev
pnpm --filter @mosaic/brand dev
pnpm --filter @mosaic/flutter dev      # http://localhost:3010
```

Run `pnpm review` to browse the standalone portfolios with sample content. Open
[Product](http://localhost:3011), [Freelance](http://localhost:3012),
[Full-stack](http://localhost:3013) or [Brand](http://localhost:3002).
The command reads the checked-in review snapshot. The [content reference](guide/content-reference.md)
marks fictional entries with **[DUMMY]**.

End-to-end checks run on one site at a time: `pnpm --filter @mosaic/e2e assemble` for the hub and
brand, `pnpm --filter @mosaic/e2e assemble flutter` for the Flutter site, then `test:e2e` and
`lighthouse`.

#### Admin (`apps/cms`)

The admin only starts through these commands, each reading its own env file
(`apps/cms/.env.dev`, `apps/cms/.env.prod`; values in the file win over the shell):

```sh
pnpm cms:dev    # dev database, schema synced from code, http://localhost:3000/admin
pnpm cms:prod   # production database, migrations only, http://localhost:3001/admin
```

Sample data (dev database only; `seed` refuses `APP_ENV=production` and the production host from `.env.prod`):

```sh
pnpm seed         # replace sample data: "Sample:" titles, every collection and profile, marked _seed
pnpm seed:purge   # delete every _seed document and blank seeded globals
```

Content snapshot (what the sites build from; written to `packages/content/snapshot/`, never committed):

```sh
pnpm content:export                              # CI: reads the env it is given
pnpm --filter @mosaic/cms content:export:dev     # from the dev database
pnpm preview                                     # dev content with drafts, then the site dev server
```

A production export or build refuses snapshots that contain seed data or drafts.

Migrations: dev syncs its schema from code, production only changes through migrations
in `apps/cms/src/migrations`. CI fails if the schema changes without one.

```sh
pnpm --filter @mosaic/cms payload:dev migrate:create <name>   # after changing a collection or global
pnpm --filter @mosaic/cms payload:prod migrate                 # apply to production
```

Payload CLI commands go through the same files: `pnpm --filter @mosaic/cms payload:dev migrate:status`.

Integration tests and local admin work use the Postgres in `docker-compose.yml`:

```sh
docker compose up -d
pnpm --filter @mosaic/cms test
```

After changing a collection or global, regenerate the committed files (CI fails if they drift):

```sh
pnpm --filter @mosaic/cms generate:types
pnpm --filter @mosaic/cms generate:importmap
```

Both need `APP_ENV=test`, `DATABASE_URL` and `PAYLOAD_SECRET` set.

Env templates: `apps/cms/.env.{dev,prod}.example`, `apps/site/.env.example`, `workers/contact/.dev.vars.example`. Copy them without the `.example` suffix; the copies are git-ignored.

#### Contact Worker (`workers/contact`)

Receives contact-form posts: checks the origin, validates with Zod, drops honeypot hits,
verifies Turnstile, inserts into `inquiries` as the insert-only `contact_worker` role, and
sends one Resend notification with every value HTML-escaped.

```sh
pnpm --filter @mosaic/contact-worker dev      # local, with workers/contact/.dev.vars
pnpm --filter @mosaic/contact-worker test     # unit tests
MIGRATED_DATABASE_URL=… pnpm --filter @mosaic/contact-worker test:int   # against a migrated DB
pnpm --filter @mosaic/contact-worker deploy   # needs `wrangler login`
```

Production secrets (`wrangler secret put`): `DATABASE_URL`, `TURNSTILE_SECRET_KEY`, `RESEND_API_KEY`.
The `contact_worker` role is created by hand on each Neon branch; its grants live in a
migration, which must be re-run if `inquiries` is rebuilt.

#### End-to-end checks (`e2e`)

They run against both sites built from the current snapshot, assembled like the deploy and
served the way GitHub Pages serves them (gzipped, `/a` from `a.html`):

```sh
pnpm --filter @mosaic/site build && pnpm --filter @mosaic/brand build
pnpm --filter @mosaic/e2e assemble
pnpm --filter @mosaic/e2e test:e2e     # crawl, smoke, WCAG 2.2 AA, keyboard, motion, script budget
pnpm --filter @mosaic/e2e lighthouse   # mobile, one page per template; reports in e2e/.lighthouseci
pnpm --filter @mosaic/e2e og:images    # share images and icons, after a tagline, colour or font change
```

Lighthouse budgets: Performance, Accessibility and Best Practices 95+ and SEO 100 on the
personal site; Performance 85+ and Accessibility 95+ on the brand, which has no SEO score while
it is `noindex`. The first run needs `pnpm --filter @mosaic/e2e exec playwright install chromium`,
and Lighthouse needs Chrome.
