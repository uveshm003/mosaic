#!/usr/bin/env bash
# Builds the personal site and the brand with production content plus dummy content, writes
# guide/content-reference.md, and serves the result at http://localhost:4317.
# Local only: production content is put back right after the build, and a production build
# refuses the dummy documents anyway (they're marked as seed data). Ctrl+C stops the server.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
repo="$(cd "$here/../.." && pwd)"
snap="$repo/packages/content/snapshot/snapshot.json"
prod="$here/snapshot.production.json"
preview="$here/snapshot.preview.json"

node "$here/make.mjs" "$snap" "$prod" "$preview"
cp "$preview" "$snap"
trap 'cp "$prod" "$snap"' EXIT
(cd "$repo" && pnpm --filter @mosaic/site build >/dev/null && pnpm --filter @mosaic/brand build >/dev/null && node e2e/assemble.mjs)
cp "$prod" "$snap"
node "$here/content-reference.mjs" "$preview" "$here/../content-reference.md"
echo "Preview at http://localhost:4317 (Ctrl+C to stop)"
cd "$repo/e2e" && PORT="${PORT:-4317}" node server.mjs
