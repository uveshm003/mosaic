# Demo walkthrough (to record)

About 2 minutes, screen and voice, uploaded to YouTube as unlisted or public. Then link it from the Mosaic case study (`links.video`) and add the link here.

Demo admin: https://mosaic-demo-admin.vercel.app (login `reviewer@example.com` / `mosaic-demo-reviewer`, prefilled).

## Shots

1. **Live site, 10 s.** Open https://uveshm003.github.io, hover the portfolio cards, open Full-stack. "One codebase, five designs, all static files on GitHub Pages."
2. **Demo admin login, 10 s.** Show the "Demo data, resets nightly" banner and the read-only reviewer login.
3. **Content model, 30 s.** Open Projects and one project. Show per-portfolio overrides (the same project worded differently per portfolio), demo status, confidentiality, and the architecture diagram fields.
4. **Guards, 20 s.** Try to edit something: refused, because the reviewer is read-only. Mention that seed data can never reach production: the build fails if the snapshot has any.
5. **Publish flow, 30 s.** Back on the Full-stack case study, show the request tracer and the diagram. Say how a change travels: admin → snapshot export in CI → static build → Pages. Images are copied in at build.
6. **Close, 10 s.** The repo link, and "it costs nothing to run".

## Don'ts

- No real production admin on screen, only the demo.
- No client or employer screenshots (confidentiality checkpoint).
