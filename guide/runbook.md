# Runbook

Commands run from `~/Desktop/open_source/mosaic/mosaic`. Requires Node 26 and pnpm 12. The full command list is in the repo README.

## Edit production content

```sh
pnpm cms:prod      # admin on the production DB: http://localhost:3001/admin (needs apps/cms/.env.prod)
```

Edit, then **publish** each document (drafts don't ship). For bulk edits, use a Payload Local API script in
`apps/cms/scripts/local/` (git-excluded through `.git/info/exclude`). Production content never goes into git.
Images uploaded here go to the `mosaic-media` Blob store, and the deploy copies the ones in use into the site.

## Demo admin

```sh
pnpm dlx vercel deploy --prod                       # from the repo root, after cms changes reach main
gh workflow run demo-reset.yml -R uveshm003/mosaic  # reseed now; it also runs nightly
```

## Ship

```sh
gh workflow run deploy.yml -R uveshm003/mosaic
gh run watch -R uveshm003/mosaic $(gh run list -R uveshm003/mosaic --workflow deploy.yml --limit 1 --json databaseId -q '.[0].databaseId')
```

The deploy exports the snapshot (refusing seed data and drafts), builds, runs e2e and Lighthouse, then publishes.

## Code changes

Branch, open a PR, let CI pass, then squash-merge. CI runs lint, typecheck, tests, migration checks, an e2e
crawl and Lighthouse.

```sh
pnpm install && pnpm lint && pnpm typecheck && pnpm test
pnpm cms:dev                                  # dev admin, :3000 (apps/cms/.env.dev exists)
pnpm preview                                  # dev content plus the site dev server
```

After changing a collection or global, add a migration
(`pnpm --filter @mosaic/cms payload:dev migrate:create <name>`) and regenerate the types and importmap.
CI fails without them.

**Apply a migration to production before merging its PR.** The merge starts a deploy, and the deploy's export
fails on missing columns until `pnpm --filter @mosaic/cms payload:prod migrate` has run. The demo database gets
migrations from the nightly reset.

## Rules for the content

- Lead with Flutter, native Android and feature ownership. Hardware stays, but never as the headline.
- Say "AI-assisted", never "Claude Code".
- Employer line: "Halma India PLC", with "Software Engineer (Sensit Technologies)" beneath it.
- Teardowns and proposals carry "Independent analysis. Not affiliated with <company>."
