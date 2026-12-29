# Pending

In order. Checked on 2026-12-14. The ₹0 plan and what each step needs are in [release-plan.md](release-plan.md).

## 1. In progress (me)

- Separate sites in the new look (#72, ADRs 0004 and 0005). Flutter is merged (#73). Full-stack, Product, Freelance and Brand are built and checked (#79), in PRs #81 to #84, and wait for your OK on the screenshots. Each publishes to `uveshmenpur-<site>.vercel.app` once the Vercel token is set (ADR 0005). Then the Spotify Worker, and the hub's old paths become redirects.

## 2. Only you can do

- [ ] Vercel token for the deploy: open https://vercel.com/account/settings/tokens and create a token (scope: your account, any expiry you like). Save it in GitHub: the repo → Settings → Secrets and variables → Actions → `VERCEL_TOKEN` → Update. (Not with `! gh secret set` in Claude Code: it can't take typed input there, and saved an empty value on 2026-12-14. In your own terminal it works.) Until then the deploy builds and checks every site but publishes none.
- [ ] Freelance enquiries: in the Cloudflare dashboard → Turnstile → the widget → Settings → Hostname management, add `uveshmenpur-freelance.vercel.app`. Until then the form's check fails there, and visitors can only email you.
- [ ] Replace the dummy content with your own: every file in [content/](content/) with `dummy: true` (marked **[DUMMY]** in [content-reference.md](content-reference.md)). Case-study write-ups for your real projects are drafted from your own bullets and need your approval. New content: copy a template from [templates/](templates/). See [templates/README.md](templates/README.md).
- [ ] Cloudflare Web Analytics token: dashboard → Web Analytics → add `uveshm003.github.io`, then send me the token (I put it in the admin's Site settings).
- [ ] Google Search Console: URL-prefix property `https://uveshm003.github.io/`, HTML-tag method, then send me the `content` value (it goes in the `GOOGLE_SITE_VERIFICATION` repo variable). Then submit `sitemap.xml` there.
- [ ] One real contact-form submission from your browser, to prove the email arrives. A scripted check on 2026-11-30 confirmed the Worker refuses foreign origins, bad fields and fake Turnstile tokens.
- [ ] Record the demo walkthrough ([demo-walkthrough.md](demo-walkthrough.md)) and send me the YouTube link.
- [ ] SyncIT, Dasher, Odigo: confirm the credit wording and that resume-level facts are OK to show.
- [ ] SyncIT bullets: the 5 new ones went on the Flutter and Android wording. Two overlap older bullets there ("several legacy apps", "two tiers"), so tell me which to keep.
- [ ] Brand: replace or approve the 3 starter posts. `noindex` stays on until then. (The name is decided: your own.)
- [ ] Mosaic case study (`docs/case-studies/mosaic.md`): approve the wording. The project is already live on Full-stack.
- [ ] Freelance "how I work" text (audience, process, principles, FAQ): write your own.
- [ ] About-me file for the root page (spec: About-me checkpoint).
- [ ] Sensit web panel: confidentiality checkpoint before it appears on Full-stack.
- [ ] Resume employer line: the export prints "Software Engineer · Sensit Technologies"; the spec wants "Software Engineer (Sensit Technologies)". Pick one.

## 3. Proposals (your call)

- **Native section on the Flutter page.** The spec's Phase 2 lists one, and the page doesn't have it. With Anchor and Unreel live, it could hold the native Android work (Kotlin, Compose), the BLE and platform-channel work inside Flutter apps, and later BitChord. It changes the approved Flutter design and would repeat two Featured work cards, so it waits for you.

## 4. Housekeeping (optional)

- [ ] Delete the merged remote branches (my attempt was blocked by permissions):
      `git push origin --delete chore/next-security test/quality-gates feat/restyle-hub-and-flutter feat/one-look-across-portfolios`. Keep `design/directions` (old design history).
- [ ] Publish button token (fine-grained, Actions read and write) in `apps/cms/.env.prod`, if you want one-click deploys from the admin.

## Done

- 2026-12-29: Flutter and Product are one page each, with the new text. Full-stack, Freelance and Brand are offline, so their items above wait (ADR 0006).
- 2026-12-03: one look across every portfolio is live (#67, Paper and Navy): shared palette, type and components,
  a shared top bar, important content first, Flutter's terminal, playground and demos on /flutter/lab. #65 closed as
  superseded.
- 2026-12-03: production migration applied and deploys working again. Dependabot alerts on. Split skills merged in production (e.g. "Flutter (Android, iOS, Windows, macOS, Web)" is one skill again). Restyle screenshots in [design-review/](design-review/).
- 2026-11-30: dependency advisories fixed (#61, `pnpm audit` clean). The spec's acceptance boxes that pass are ticked (#63). The seven left open each need you.
- 2026-11-29: `.env.prod` created and `PAYLOAD_SECRET` rotated. CI green (#49). Content update live (#51, #57). Analytics and Search Console code (#53). Media on Vercel Blob (#55, ADR 0003). Demo admin live at https://mosaic-demo-admin.vercel.app, reset nightly (#59). Issues #13 and #16 closed.
