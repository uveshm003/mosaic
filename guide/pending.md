# Pending

Checked on 2027-01-01. The Flutter and Product sites are live, and every deploy publishes them. Nothing is in progress.

## 1. Only you can do

- [ ] Google Search Console: URL-prefix property `https://uveshmenpur-flutter.vercel.app/`, HTML-tag method, then send me the `content` value (it goes in the `GOOGLE_SITE_VERIFICATION` repo variable). After the next deploy, submit `sitemap.xml` there. The same for `https://uveshmenpur-product.vercel.app/` if you want it, which needs its own value.
- [ ] Read the project points on both sites once, and tell me what to change.

## 2. Proposals (your call)

- **Publish button.** One-click deploys from the admin need a fine-grained token (Actions, read and write) in `apps/cms/.env.prod`. Without it, start them from the command line ([runbook.md](runbook.md)).

## 3. Only if an offline site comes back

Full-stack, Freelance and Brand are offline (ADR 0006). Their code and content are kept, and these wait with them.

- [ ] Replace the dummy content: every file in [content/](content/) with `dummy: true` (marked **[DUMMY]** in [content-reference.md](content-reference.md)). New content starts from [templates/](templates/).
- [ ] Freelance: add `uveshmenpur-freelance.vercel.app` to the Turnstile widget's hostnames, send one real enquiry to prove the email arrives, and write your own "how I work" text.
- [ ] Brand: replace or approve the 3 starter posts. `noindex` stays on until then.
- [ ] Full-stack: approve the Mosaic case study (`docs/case-studies/mosaic.md`), record the demo walkthrough ([demo-walkthrough.md](demo-walkthrough.md)), and decide whether the Sensit web panel may appear.

## Done

- 2027-01-01: Lumaviz and Cairn are in Personal projects, with videos and screenshots.
- 2027-01-01: Open source has its own page, the menu names it and the Lab, and Experience comes before Products. `apps/flutter/src/lib/open-source.ts` holds the page's projects and the fixes it explains; new merged pull requests appear by themselves.
- 2026-12-31: the Lab is a playground (#91). Every project is a card with all its points (#92). New videos and screenshots of SpeakUp, QuickServe and Mosaic (#89, #90).
- 2026-12-29: the old address forwards to the live sites (#86). Project videos, screenshots and drawings (#88).
- 2026-12-14: the Vercel token is set, and each site deploys to its own address (#73, #79, ADRs 0004 and 0005).
- 2026-12-29: Flutter and Product are one page each, with the new text. Full-stack, Freelance and Brand are offline (#87, ADR 0006).
- 2026-12-03: one look across every portfolio is live (#67, Paper and Navy): shared palette, type and components,
  a shared top bar, important content first, Flutter's terminal, playground and demos on /flutter/lab. #65 closed as
  superseded.
- 2026-12-03: production migration applied and deploys working again. Dependabot alerts on. Split skills merged in production (e.g. "Flutter (Android, iOS, Windows, macOS, Web)" is one skill again). Restyle screenshots in [design-review/](design-review/).
- 2026-11-30: dependency advisories fixed (#61, `pnpm audit` clean). The spec's acceptance boxes that pass are ticked (#63). The seven left open each need you.
- 2026-11-29: `.env.prod` created and `PAYLOAD_SECRET` rotated. CI green (#49). Content update live (#51, #57). Analytics and Search Console code (#53). Media on Vercel Blob (#55, ADR 0003). Demo admin live at https://mosaic-demo-admin.vercel.app, reset nightly (#59). Issues #13 and #16 closed.
