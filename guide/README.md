# Mosaic guide

My portfolio platform. This folder holds notes about the project: status, plans, runbooks and design reviews. It moved into the repo on 2026-12-04 (#68).

- **Live site:** https://uveshmenpur-flutter.vercel.app and https://uveshmenpur-product.vercel.app. Full-stack, Freelance and Brand are offline and forward to Flutter (ADR 0006). https://uveshm003.github.io only redirects to them (`.github/scripts/redirects.mjs`)
- **Repo:** `~/Desktop/open_source/mosaic/mosaic` (github.com/uveshm003/mosaic); this folder is `guide/` in it
- **Design and history:** `docs/SPEC.md` (the spec), `docs/checkpoints.md` (every decision so far), `docs/decisions/` (ADRs)

## Files

| File | What's in it |
|---|---|
| [pending.md](pending.md) | Everything still to do, in order |
| [release-plan.md](release-plan.md) | How to release everything for ₹0, and what each step needs |
| [content-update.md](content-update.md) | The exact wording for the production content update |
| [runbook.md](runbook.md) | How to edit content, ship it and run checks |
| [demo-walkthrough.md](demo-walkthrough.md) | Shot list for the demo admin video |
| [content-reference.md](content-reference.md) | Everything on the site, page by page and in full; dummy items marked **[DUMMY]** |
| [templates/](templates/) | One template per kind of content (case study, teardown, proposal, article, brand post, testimonial, freelance words), with how to add it |
| [content/](content/) | Content as files: dummy placeholders now, your own drafts later. The preview reads them |
| [preview/](preview/) | Local preview of the site with the files in content/: `bash guide/preview/preview.sh`, then http://localhost:4317 |

## How it fits together

- Next.js static export for the sites, served by GitHub Pages. No server in production.
- Text and projects live in **Payload backed by Neon Postgres**, not in git. I edit them in a local admin.
- The `deploy.yml` workflow exports the published content to a snapshot, builds both sites, tests them and publishes.
- The contact form goes to a Cloudflare Worker (live at `mosaic-contact.mosaic-contact-worker.workers.dev`).
- Images live in Vercel Blob and get copied into the Pages build at deploy (ADR 0003). The demo admin runs on Vercel Hobby.

## State on 2026-11-29

- Live since 2026-11-01. All profiles are on, Brand stays `noindex`.
- The 2026-11-28 content update is live (name, Flutter and native Android positioning, Anchor, Unreel).
- Demo admin live at https://mosaic-demo-admin.vercel.app. `main` CI is green.

## Tooling

Matt Pocock's skills (`mattpocock-skills` plugin) are installed for this repo only, in the git-ignored
`.claude/settings.local.json`. Run `/setup-matt-pocock-skills` once in the repo before using `/triage`, `/to-tickets` and similar.
