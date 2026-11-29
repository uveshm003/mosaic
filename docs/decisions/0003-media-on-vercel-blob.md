# 0003. Media on Vercel Blob, copied into the Pages build

Date: 2026-11-29
Status: Accepted. Supersedes the "R2 for images" row in the spec's decision log.

## Context

The spec stored images in Cloudflare R2. Cloudflare asks for a payment card before R2 can be enabled, and Uvesh chose not to add one, so uploads stayed on the local admin's disk and never reached the live sites. The demo admin on Vercel can't keep uploads on disk at all. The release has to cost nothing.

## Decision

- Payload stores media in Vercel Blob when `BLOB_READ_WRITE_TOKEN` is set: store `mosaic-media` for the production admin, `mosaic-media-demo` for the demo admin and its nightly reset. Dev and test keep local disk. Both stores are public, since they only hold images meant for the public sites.
- Media URLs skip Payload's access control, so a document's `url` is the public store URL. Every file name gets a random suffix, so uploads for restricted or draft work can't be found by guessing.
- The deploy's export reads the production store token (`PRODUCTION_BLOB_READ_WRITE_TOKEN`); without it Payload would give admin-local URLs.
- The snapshot export downloads every image that published content uses into `apps/site/public/media/` and rewrites the snapshot to `/media/<file>`. The brand site is served from the same origin, so it uses the same paths.

## Consequences

- Visitors load images from GitHub Pages, never from Blob. Vercel Hobby allows 1 GB stored and 10 GB transfer a month, and going over locks the store for 30 days instead of billing; with Blob only read at deploy, the site's traffic doesn't count against it.
- Images count toward the 1 GB Pages site limit.
- The `media` table gains the storage plugin's `prefix` and `_objectKey` columns in every environment (`alwaysInsertFields`), so one set of migrations fits all.
- If the brand ever moves to its own domain, its images need their own copy or absolute URLs.
