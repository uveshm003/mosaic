---
# Overrides the real Mosaic case study in the preview only. The first sections keep the real
# write-up; the rest extends it from the repo's own history. Draft to approve.
dummy: true
slug: mosaic
team: Solo project, AI-assisted
metrics:
  - label: Running cost
    value: ₹0 a month
  - label: Sites from one admin
    value: 6 (hub, 4 portfolios, brand)
  - label: JavaScript per page
    value: Under 150 KB
  - label: Accessibility
    value: WCAG 2.2 AA, checked in CI
journey:
  - stage: Write
    they: Edits content in the local admin
    hurts: Content spread across repos and files
    fix: Payload is the only writer
  - stage: Publish
    they: Presses Publish
    hurts: Manual builds and uploads
    fix: A GitHub Actions deploy to GitHub Pages
  - stage: Visit
    they: A recruiter opens a portfolio
    hurts: Slow sites behind servers
    fix: Static pages, no server at runtime
  - stage: Contact
    they: Sends a message
    hurts: Spam and leaked keys
    fix: A Worker with Turnstile and an insert-only role
decisions:
  - question: Where does content live?
    options: [Markdown in the repo, A headless CMS with a database]
    chosen: A headless CMS with a database
    why: One place to write for six sites, with drafts, validation and a real editing UI.
  - question: Does the site need a server?
    options: [Server-rendered pages, Static export from a snapshot]
    chosen: Static export from a snapshot
    why: Nothing to run, nothing to pay for, and nothing for an attacker to call.
  - question: How do test data and production stay apart?
    options: [Care and checklists, Rules in code]
    chosen: Rules in code
    why: Seeded documents carry a flag, and a production build refuses any snapshot that contains one.
---
## The problem

Five portfolio profiles and a brand site, each with its own audience and job, but one place to write content and no server to run or pay for.

## The approach

Payload is the only writer. A build step exports published content into a typed snapshot, and both Next.js sites are static exports built from it, so nothing calls the admin at runtime.

Environments are separated by code, not care: seeded documents carry a flag, the seed refuses the production database, and a production build fails if the snapshot contains seed data.

The contact form posts to a Cloudflare Worker that checks Turnstile and a honeypot, validates with Zod, inserts into Postgres as a role that can only insert inquiries, and sends one email.

## How it is built

- **One monorepo** with pnpm workspaces and Turborepo: the personal site, the brand site, the admin, the contact Worker, and shared packages for content types, design tokens and UI.
- **One design system.** Every portfolio shares one palette, type family and set of components, and keeps its own layout and signature interaction.
- **Quality gates in CI:** lint, type checks, unit tests, migration checks, an end-to-end crawl of every page, axe accessibility checks in light and dark, keyboard and reduced-motion tests, a JavaScript budget, and Lighthouse.
- **Images** live in Vercel Blob and are copied into the static build, so the live site never depends on the admin.

## The outcome

Publishing is a button in the local admin that starts a GitHub Actions deploy to GitHub Pages. A public demo admin, reset every night, lets anyone look around as a read-only reviewer.

## What I learned

Most of the work was not the pages. It was making the boring parts safe: environments that cannot mix, builds that refuse bad input, and a deploy that anyone could run without knowing how it works.
