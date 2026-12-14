# Checkpoints

Answers from each checkpoint in `docs/SPEC.md`, recorded before work continues. Newest last.

## Accounts and domain (Phase 0)

2026-10-30

- Domain: not buying one. Both sites go on GitHub Pages at `uveshm003.github.io`, the brand under `/brand` (ADR 0002).
- Accounts: GitHub (`uveshm003`) only. Cloudflare, Neon, Resend and Vercel don't exist yet; create them in Phase 1 when each is first needed.
- Env values: none yet. Templates list every variable; real values go only in git-ignored env files and GitHub secrets.

## Phase 0 sign-off

2026-10-30. Uvesh signed off Phase 0 (repo and tooling). Phase 1 starts.

## Design interview: root page and Flutter profile

2026-10-31. The rest of Phase 1 (R2, the demo admin, the Publish token) is paused so the interface can be reviewed first.

- Three directions were built on seed data (editorial; dark and immersive; Swiss and technical). Uvesh left the choice to me.
- Root page: editorial (Fraunces and Inter, warm paper, drop cap, numbered profile index, scroll reveal off under reduced motion).
- Flutter profile: Swiss and technical (IBM Plex Sans and Mono, grid, case-study table with a platform per column, CSS-only platform filter).
- The dark, immersive direction was set aside: busiest visually, and the only one needing JavaScript.
- Still open for Phase 2: the about-me file, confidentiality per project, and the first Flutter demo.

### Root page revised

2026-10-31. Uvesh found the editorial root too basic and too thin, so the design interview was run properly:

- Ambition: playful and interactive. References: Brittany Chiang's developer portfolio, Awwwards-style motion, Bruno Simon's playfulness (no WebGL; the spec keeps 3D on the brand site).
- Root sections: an interactive terminal, about with "currently building", draggable featured work, experience tabs, a skills board, a Flutter counter-app playground, writing, and contact with a form.
- Seed data now uses realistic, clearly fictional English instead of lorem ipsum, so reviews read like a real portfolio.
- The Flutter profile gets the same treatment next.

### Hub and Flutter redesigned with art direction

2026-10-31. Uvesh asked for the root to be a hub linking every portfolio (not a portfolio itself), for each portfolio to look like its own domain, and for less "AI-made" colour and glow.

- Root hub: "the name as a monument" in stone and blueprint, Erode. The surname is cut into one slice per portfolio and each slice links to it; pictures of Ahmedabad from open collections, credited on the page.
- Flutter: "the split stage" in blush, sage and slate (close to Material 3 tonal palettes), Pilcrow Rounded instead of the dealt serif, because a serif suits neither the domain nor a look distinct from the hub. The fixed half runs the app: terminal, then each project's screen, the counter app, then the six targets. Hummingbird plates nod to Dash; all public domain or CC BY-SA, credited.
- Both pass the art-direction inspector with no failures. Remaining warnings: no video (an honest clip would cost the mobile performance budget), and the Flutter type change above.

### Back to the dark, playful design

2026-10-31. Uvesh preferred the earlier dark, playful build to the art-directed one and asked for it on both pages, as it was.

- Flutter: the playful portfolio is restored (terminal, draggable work deck, experience tabs, skills board, counter-app playground, contact form).
- Root: a hub in the same style. A terminal where `ls` lists the portfolios and `cd <name>` opens a built one, a bento of portfolio cards (unbuilt ones say "Coming later"), about and contact.
- The art-directed versions (name monument, split stage) and their pictures and fonts are removed; they stay in this branch's history.
- Per-portfolio identities for Product, Freelance, Full-stack and Brand are still to be designed when those profiles are built.

## Phase 1: what waits

2026-10-31. Uvesh asked to keep the remaining Phase 1 account steps for later and move on: the Vercel deploy of the demo admin (with where demo media lives, since Vercel can't keep uploads on disk) and the Publish token. Phase 1 is not signed off yet.

- Media: Uvesh chose not to add a payment card, which Cloudflare needs before R2 can be enabled. Uploads stay on the admin's local disk for now; R2, or another store, gets decided later.
- Demo reset: the nightly schedule in `.github/workflows/demo-reset.yml` is paused until the demo admin is deployed, since nothing serves the demo database yet. Restore the `schedule` trigger when it goes live; it can still be run by hand.

## Flutter demos

2026-10-31. Proposed: an animation playground, a simulated device dashboard, a Riverpod state visualiser and a Flame mini-game. Uvesh asked for all of them. They live in `demos/flutter`, share one engine copy and the site's theme, load no third-party resources, and load on the Flutter page only when the visitor presses Run.

## Design interview: Brand

2026-10-31. Phase 2's open items wait (about-me file, confidentiality, Lighthouse CI, OG images); Uvesh asked to move on to the brand.

- Feel: bold agency. Light and dark, following the visitor's setting. Motion: a mix (calm reading pages, scroll reveals, one showpiece on the home page).
- Voice: Uvesh left it to me, as long as it blends two or more. Sharp and opinionated, with wit; analytical where a breakdown needs it.
- Three directions were built on seed data: Billboard (wide black grotesk, colour bands), Poster wall (serif italics, every post a poster) and Studio 3D (a turnable 3D mark over a Swiss index). Uvesh picked the Poster wall.
- Name: the spec's working name, Menpur Studio, until the brand-name checkpoint. The site stays noindex until then.

## Design interview: Freelance

2026-10-31.

- Services: mobile apps, web apps and dashboards, backends and APIs, MVPs, maintenance, plus vibe-code cleanup, forward-deployed engineering and AI-assisted engineering. They are grouped as build, fix and embed.
- Feel: friendly and warm combined with Swiss precision. Light and dark follow the system. Signature interaction: the process timeline.
- Two directions were built (Warm grid, Blueprint). Uvesh liked the Blueprint best and asked for a combination of both, with more content. The result is the blueprint look with the warm grid's cream paper, terracotta second accent, softer corners and hand-drawn underline.
- Everything about how Uvesh works (audience, process steps with "you get" and "your part", principles, FAQ) lives in the admin under Profiles → Freelance. Dev seed text stands in until Uvesh writes his own; the page shows only what is filled in.

## Design interview: Full-stack

2026-10-31.

- Feel: a mix of all three offered (product dashboard, system diagrams, developer tool). Light and dark follow the system. Signature interactions: all three (request tracer, ⌘K command palette, stack explorer).
- With every answer being "all", one combined design was built instead of separate directions, and reviewed through its pull request.
- Diagrams are structured data on each project (nodes, connections and a request trace), editable in the admin and checked so every connection points at a real node.
- The platform's own case study is drafted from facts in this repository (`docs/case-studies/mosaic.md`) for Uvesh to approve before it reaches production. The demo admin card appears once the demo admin is deployed.

## Product framing and design interview

2026-10-31.

- Framing: both product-management roles and product-minded engineering roles.
- Weight: case studies, teardowns and proposals side by side, equally. Dasher, SyncIT and Odigo still need their confidentiality and credit-wording checkpoints before they appear in production.
- Feel: editorial memo pages with an interactive canvas underneath. Light and dark follow the system. Signature interactions: all three (journey map, decision log, before/after slider), each used where a piece of work has the data for it.
- Teardowns and proposals always carry "Independent analysis. Not affiliated with <company>."

## Resume files

2026-10-31.

- The existing resumes are Uvesh's Markdown files for Product, Mobile, Broad and Fullstack (outside the repo). Android and Flutter have no Markdown of their own; they follow the Mobile structure and differ by what is flagged for each. ProductCompany follows Product.
- `pnpm resume:export` reproduces the structure exactly: parsing each of the four files into the content model and rendering it back gives identical bytes. The check ran locally; none of the resume content is in the repo.
- The ReportLab PDF step stays outside the repo for now; the export writes Markdown only.
- Employer line: the current files say "Sensit Technologies" with "(Halma PLC)" in the detail. The spec's format is "Halma India PLC" with "Software Engineer (Sensit Technologies)" beneath it, so production content should use that, and the export prints whatever is entered.

## Production content

2026-11-01.

- Uvesh asked for production content drafted from his resume files, for his review before anything is published. It was entered through the Local API from outside the repo: person, projects and services as drafts; experience, education, skills and tech (no drafts in those collections); profile wording with every profile still off.
- SyncIT, Dasher and Odigo are restricted drafts and wait for their confidentiality checkpoints. No phone number is stored.
- Launch checkpoint still open: each profile's `enabled` flag goes on only after Uvesh reviews the drafts in `pnpm cms:prod` and publishes them.
- Launch (same day): Uvesh chose to go live before reviewing, since the site isn't being shared until everything is reviewed. Published: person, public projects, services; root, Flutter, Full-stack and Freelance on. "Claude Code" in resume wording became "AI-assisted" so nothing on GitHub names it.
- Then Product and Brand too, on the same terms. SyncIT, Dasher and Odigo were set to public with resume-level facts only (no screenshots, code or internal details); their credit wording and confidentiality still need Uvesh's confirmation. Product also shows QuickServe and SpeakUp as case studies. Brand uses the working name Menpur Studio (still `noindex`) with three starter posts written for Uvesh to replace or approve.

## Name

2026-11-19. Uvesh chose "Uvesh Menpur" as the one name everywhere (this site, the GitHub profile and commits), replacing "Uvesh Menpurwala". The code, the share images and the spec use it. The name in the Person global is production content, so it changes in the admin.

## Releasing for ₹0

2026-11-29. Uvesh asked to release the whole portfolio without spending anything: no card on any account, no domain.

- Media: Vercel Blob instead of R2, with the export copying used images into the Pages build (ADR 0003).
- Demo admin: both a live admin on Vercel Hobby and a YouTube walkthrough. The admin is live at https://mosaic-demo-admin.vercel.app (project `mosaic-demo-admin`, deployed by hand with `vercel deploy --prod`), and the nightly reset runs again.
- Content: the 2026-11-28 update went into production (name, Flutter and native Android positioning, Anchor, Unreel, SyncIT bullets).

## Hub and Flutter restyle

2026-12-03. Uvesh found the colour grading and parts of the styling of the hub and the Flutter portfolio AI-generated-looking.

- Kept: the layout and every interaction (terminal, work deck, tabs, skill filter, playground, demo lab, contact form).
- Removed: teal on blue-black, glow blobs and the cursor glow, the Bricolage, Inter and JetBrains Mono trio, numbered section titles, the traffic-light terminal, pill buttons and chips, and rainbow mockups.
- Two palettes were built on production content. Uvesh picked Brick (warm black, brick vermilion, brass) over Marigold. Type is Archivo expanded with IBM Plex.
- The brand portfolio's labels moved to more professional terms: Brand & Marketing, brand analyses, campaign concepts, formats.

## One look across every portfolio

2026-12-03. Uvesh still found the restyled hub and Flutter pages generated-looking, and asked for every portfolio to look uniform while keeping its own style and structure, in one colour that suits every audience, with the important content first.

- One palette, one type family (Archivo headlines, IBM Plex Sans, Mono and Serif) and shared buttons, cards, tags and labels for the hub, all four portfolios and the brand. Light and dark follow the visitor's setting. Cards and buttons share a 6px radius and tags a 4px one; no pills.
- A shared bar on every portfolio page: the name back to the hub, and every live portfolio with the current one marked.
- Important first. Hub: the portfolios sit right under the name; the terminal moved below About. Flutter: a top bar with GitHub (its primary action), then the work as a visible grid, experience, skills and contact; the terminal, playground and demo lab moved to `/flutter/lab`. The draggable work deck became a grid, so every project is visible at once. Product: the work list comes before the canvases. Full-stack: projects and the stack explorer come before the architecture diagram.
- Kept: each portfolio's layout and signature interaction (hub terminal, Flutter demos, Product memo and canvases, Freelance blueprint and timeline, Full-stack app shell, request tracer and command palette, Brand poster wall).
- Two palettes were built on production content. Uvesh picked Paper and Navy (warm paper, ink, a navy accent, brass for secondary marks) over Paper and Brick.

## Separate sites in a new look

2026-12-13. Uvesh asked for a revamp modelled closely on nikhilsai.in, with only the content differing, and for every portfolio to become its own site with no hub, at `uveshmenpur.<portfolio>`.

- Address: without a domain, each site gets its own free GitHub organization and is served from its root, e.g. `uveshmenpur-flutter.github.io` (ADR 0004). Uvesh chose this over project pages under one account.
- All five portfolios become standalone sites, built one at a time and Flutter first, each with screenshots next to the reference before it merges.
- The look: the reference's layout and tokens (dashed rails and rules, hatched bands, system UI with Geist Mono, light and dark by toggle) replace Paper and Navy. The changes from the reference are for WCAG 2.2 AA: darker muted text, emerald 700 in light mode, and ribbons hidden from screen readers with a text status instead.
- Experience gets its own section on the home page, after the tech stack.
- A live Spotify "Last played" strip, through a small Worker holding the refresh token. Uvesh has Spotify Premium, which development-mode apps have needed since March 2026.
- GitHub contributions are read when the site builds, and a daily deploy keeps them current.
- New content fields: a hero (status line, headline, text, badges, a call to talk) on every profile, and an avatar on the person. The Flutter hero was drafted in `guide/content/heroes.md`, approved with the screenshots, and entered in production on 2026-12-14.
- No photo (2026-12-14): Uvesh doesn't want one. Every site shows the mark instead, a "U" drawn as a patch of a GitHub contribution graph, also used for the favicon and social image. A photo uploaded under Person → Avatar would still replace it.

## Hosting moves to Vercel

2026-12-14. Uvesh didn't want five GitHub organizations added to his account (ADR 0004's hosting).

- Cloudflare Pages was tried next, with a preview deployment. On Uvesh's connection every `*.pages.dev` name is blocked as the connection starts, while `*.workers.dev`, `*.vercel.app` and Cloudflare's own addresses work. The five Pages projects and the preview were deleted.
- Uvesh suggested Vercel. Each site is a project on the existing Hobby account at `uveshmenpur-<site>.vercel.app`; all five names are reserved. The deploy uploads the checked static export (ADR 0005).
- A test upload became the Flutter project's first production deployment, a build without the demos. It stays until the first deploy from the workflow replaces it, since the Vercel CLI asks for a person's approval to delete a deployment.
- The Freelance site advertises paid work, which Vercel's Hobby plan doesn't cover. Its host is decided when it's built.

## The other four sites

2026-12-14. Full-stack, Product, Freelance and Brand are built in the new look (#79), on the shared pages from #80, in PRs #81 to #84. Each has its own tests, Lighthouse budgets and deploy step. Waiting on Uvesh:

- The screenshots of all four, in a private review page.
- The hero drafts for Full-stack, Product and Freelance (`guide/content/heroes.md`).
- Redeploying the contact Worker with the Freelance address, and the Turnstile hostname.
- Freelance's host, since Vercel Hobby is for non-commercial use.

Brand goes by Uvesh's own name, not Menpur Studio: Uvesh found the studio header "not looking good" and asked to keep it normal, so its home opens like the portfolios (mark, intro, hero, a call to talk, social links), then the posts. It stays `noindex` until the starter posts are approved, and is also built under `/brand` for the combined site until that is retired.

Approved by Uvesh on 2026-12-14: the four designs, the hero drafts, the Worker redeploy, Freelance on Vercel Hobby, and the mark (#76).
