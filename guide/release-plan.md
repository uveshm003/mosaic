# Release plan: ₹0

Goal: share uveshm003.github.io publicly with every portfolio finished, without paying for anything. Written 2026-11-29.
Item details are in [pending.md](pending.md); this file sets the order, the free service for each piece, and what each step needs.

## The ₹0 rule

- **No card on any account.** Every service below is on a plan that stops or cuts off at its limit instead of billing. With no card on file, nothing can charge you.
- **No domain** (ADR 0002) and **no R2** (Cloudflare wanted a card for it).
- A new service goes in only if it has a free plan that needs no card.

## What runs where

| Piece | Free service | Limit | Our use |
|---|---|---|---|
| Both sites | GitHub Pages | 1 GB site, ~100 GB/month bandwidth | 17.6 MB |
| CI, deploys, nightly reset | GitHub Actions | Unlimited on a public repo | |
| Content database | Neon Free | 1 GB and 100 CU-hours per project per month, 100 projects | Read only while editing and at deploy |
| Contact form | Cloudflare Workers Free + Turnstile | 100,000 requests/day | A few a day |
| Notification email | Resend Free | 100/day, 3,000/month. The `resend.dev` sender delivers only to your own address | Enough: it only emails you |
| Analytics | Cloudflare Web Analytics | Free, no cookies | Not wired yet |
| Images, if wanted | Vercel Blob (Hobby) | 1 GB stored, 10 GB transfer/month. Over the limit it locks for 30 days, no bill | Copied into the Pages build at deploy, so visitors never touch Blob |
| Demo admin | Vercel Hobby + Neon project `portfolio-demo` | Non-commercial use only | Seed data, read-only reviewer |
| Search listing | Google Search Console, Bing Webmaster | Free | Verify with a meta tag, submit the sitemap |

Images today: the sites only show images with absolute URLs, so uploads in the local admin never reach the live site.

## Steps, in order

1. **Unblock (you, ~10 min).** Create `apps/cms/.env.prod` ([pending.md §1](pending.md)). Run `wrangler login` so the Worker and its secrets can be checked.
2. **Make `main` green (me, one PR).** The reduced-motion fix in [pending.md §3](pending.md).
3. **Content (you decide, I can enter it).** The update in [content-update.md](content-update.md), then the reviews in [pending.md §4](pending.md), plus the about-me file and the Sensit web panel's confidentiality. One deploy at the end, then check the live pages.
4. **Images: Vercel Blob (decided).** Payload's Vercel Blob storage adapter, and the deploy copies only the images the content uses into the build. This closes the media half of #13.
5. **Analytics and search (you set up, I wire, one PR).** You add the site in Cloudflare Web Analytics and in Search Console. I render the beacon on both sites, pass the token in the deploy, and add the verification tag. There's no CSP to update.
6. **Demo admin, #16: live and a video (decided).** The existing Neon `portfolio-demo` project, Vercel Hobby running `apps/cms`, seed data and the reviewer user, then restore the cron in `demo-reset.yml`. Also a short YouTube walkthrough linked from the case study, which still works if the demo is ever down.
7. **Brand (you decide).** The name checkpoint and the starter posts, then turn `noindex` off and add `/brand` to the sitemap.
8. **Sign off and launch.**
   - Tick the SPEC acceptance boxes and sign off each phase.
   - Send one real contact-form submission to prove the email arrives.
   - Wait for a green Deploy run.
   - Then share: GitHub profile README and pinned repo, LinkedIn Featured, and the links on each resume variant.

## Keeping it at ₹0

- Once a month, glance at usage in Neon, Vercel (Blob) and Resend. Everything should be far below its limit.
- Vercel Blob locks for 30 days if transfer runs out. That's why images are served from Pages, not Blob.
- Never add a card, buy a domain or turn on a paid add-on without deciding it here first.

## What each step needs

Connected 2026-11-29: GitHub, Cloudflare (`wrangler`), Neon (`neonctl`), Vercel (`vercel`).

Set up 2026-11-29 (all free, no card):

| Where | What |
|---|---|
| Vercel (team `uvesh4`, Hobby) | Project `mosaic-demo-admin` (root `apps/cms`, Node 24.x) at https://mosaic-demo-admin.vercel.app. Project `mosaic-media`, which only holds the production store's token. Public Blob stores `mosaic-media-demo` and `mosaic-media` (region `bom1`) |
| GitHub `production` secrets | `PRODUCTION_DATABASE_URL`, `PRODUCTION_PAYLOAD_SECRET` (rotated), `PRODUCTION_BLOB_READ_WRITE_TOKEN` |
| GitHub `demo` secrets | `DEMO_DATABASE_URL`, `DEMO_PAYLOAD_SECRET` (rotated), `DEMO_BLOB_READ_WRITE_TOKEN` |
| Local, git-ignored | `apps/cms/.env.prod`, `apps/cms/.env.demo` |

The demo admin deploys by hand: `pnpm dlx vercel deploy --prod` from the repo root (linked to `mosaic-demo-admin`).

| Still needed | Who | Unlocks |
|---|---|---|
| Web Analytics token (a public value) and the Search Console tag. `wrangler` has no analytics scope | You, in the dashboards | Step 5 |
| Recording the demo walkthrough | You (it's your screen and voice) | Step 6 |
| Push branches, open PRs, rerun CI, trigger Deploy, run production content scripts, merge after review | Granted 2026-11-29 | Every step |
