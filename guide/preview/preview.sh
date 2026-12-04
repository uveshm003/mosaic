#!/usr/bin/env bash
# Builds the personal site and the brand with production content plus dummy content, writes
# guide/content-reference.md, and serves the result at http://localhost:4317.
# Local only: the repo snapshot is put back as it was right after the build, and a production
# build refuses the dummy documents anyway (they're marked as seed data). Ctrl+C stops the server.
# It refreshes the committed snapshot.production.json, snapshot.preview.json and
# ../content-reference.md from the latest production export; commit them when they change.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
repo="$(cd "$here/../.." && pwd)"
snap="$repo/packages/content/snapshot/snapshot.json"
prod="$here/snapshot.production.json"
preview="$here/snapshot.preview.json"

node "$here/make.mjs" "$snap" "$prod" "$preview"

# Put back exactly what was there before (a dev seed, drafts, or nothing on a fresh clone).
saved="$(mktemp)"
had_snap=0
if [ -f "$snap" ]; then cp "$snap" "$saved"; had_snap=1; fi
restore() {
  if [ "$had_snap" = 1 ]; then cp "$saved" "$snap"; else rm -f "$snap"; fi
  rm -f "$saved"
}
mkdir -p "$(dirname "$snap")"
cp "$preview" "$snap"
trap restore EXIT
(cd "$repo" && pnpm --filter @mosaic/site build >/dev/null && pnpm --filter @mosaic/brand build >/dev/null && node e2e/assemble.mjs)
restore
trap - EXIT
node "$here/content-reference.mjs" "$preview" "$here/../content-reference.md"
echo "Preview at http://localhost:4317 (Ctrl+C to stop)"
cd "$repo/e2e" && PORT="${PORT:-4317}" node server.mjs
