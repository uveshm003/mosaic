#!/usr/bin/env bash
# Checks one standalone site's build (apps/<site>/out) and publishes it to its Vercel project.
#
#   deploy-site.sh <site>
#
# Needs VERCEL_TOKEN and VERCEL_ORG_ID, and VERCEL_PROJECT_ID_<SITE> (e.g. ..._FULLSTACK).
# Without the token it checks the site and stops before publishing.
set -euo pipefail

site="$1"
var="VERCEL_PROJECT_ID_$(echo "$site" | tr '[:lower:]' '[:upper:]')"

# Links, accessibility, keyboard, reduced motion, the script budget and the site's own tests.
# Only the Flutter site carries the demos, and there they must be present.
pnpm --filter @mosaic/e2e assemble "$site"
EXPECT_DEMOS=$([ "$site" = flutter ] && echo 1 || true) \
  pnpm --filter @mosaic/e2e exec playwright test

rm -rf e2e/.lighthouseci
pnpm --filter @mosaic/e2e lighthouse

if [ -z "${VERCEL_TOKEN:-}" ]; then
  echo "::notice::VERCEL_TOKEN isn't set yet, so the $site site wasn't published."
  exit 0
fi
# Without both IDs, --yes would create and publish to a new project named "out".
if [ -z "${VERCEL_ORG_ID:-}" ] || [ -z "${!var:-}" ]; then
  echo "::error::Set the VERCEL_ORG_ID and $var repository variables."
  exit 1
fi
# The CLI reads VERCEL_TOKEN from the environment, which keeps it off the command line.
# apps/<site>/public/vercel.json uploads the static export as is: no build on Vercel, clean
# URLs and headers.
VERCEL_PROJECT_ID="${!var}" npx --yes vercel@69.1.0 deploy "apps/$site/out" --prod --yes
