#!/usr/bin/env bash
# Publishes a redirect to the Flutter site on the Vercel project of each site that is offline.
# The redirect is temporary (307), so a site can come back at the same address.
#
#   forward-site.sh <site> [<site> ...]
#
# Needs VERCEL_TOKEN and VERCEL_ORG_ID, and VERCEL_PROJECT_ID_<SITE> for each site.
set -euo pipefail

if [ -z "${VERCEL_TOKEN:-}" ]; then
  echo "::notice::VERCEL_TOKEN isn't set, so nothing was published."
  exit 0
fi
dir="$(mktemp -d)"
cat > "$dir/vercel.json" <<'JSON'
{
  "framework": null,
  "installCommand": "",
  "buildCommand": "",
  "outputDirectory": ".",
  "redirects": [
    { "source": "/(.*)", "destination": "https://uveshmenpur-flutter.vercel.app/", "permanent": false }
  ]
}
JSON
for site in "$@"; do
  var="VERCEL_PROJECT_ID_$(echo "$site" | tr '[:lower:]' '[:upper:]')"
  # Without both IDs, --yes would create and publish to a new project.
  if [ -z "${VERCEL_ORG_ID:-}" ] || [ -z "${!var:-}" ]; then
    echo "::error::Set the VERCEL_ORG_ID and $var repository variables."
    exit 1
  fi
  VERCEL_PROJECT_ID="${!var}" npx --yes vercel@69.1.0 deploy "$dir" --prod --yes
done
