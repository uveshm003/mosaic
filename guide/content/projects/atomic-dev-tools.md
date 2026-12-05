---
# Overrides the real Atomic Dev Tools case study in the preview only. The first sections keep
# the real write-up; the rest extends it from the resume bullets. Draft to approve.
dummy: true
slug: atomic-dev-tools
team: Solo project
start: 2025-06
end: 2025-09
metrics:
  - label: Tools
    value: '44'
  - label: Run in the browser
    value: 43 of 44
  - label: Account needed
    value: None
---
## The problem

Small, everyday jobs like decoding a JWT, formatting JSON, checking a CIDR range or converting a timestamp meant opening a slow desktop app or pasting tokens and API responses into an ad-heavy third-party site. I wanted one place with no load time, no account and no data leaving the browser.

## The approach

- **44 tools in one web app,** from JSON and CSV formatting to JWT and hash tools, timezone and cron helpers.
- **43 run fully client-side.** Tokens and payloads never leave the browser.
- **Per-route code splitting,** so heavy dependencies load only on the tool that needs them, and the home page stays instant.
- **A CLI generator** that scaffolds each new tool with its route, tests and listing entry, so adding the forty-fifth takes minutes.

## How it is built

Next.js and TypeScript in a Turborepo monorepo with pnpm. Each tool is a small, self-contained module with its own input parsing and error messages, and the generator keeps them consistent.

## Key decision

**Client-side by default.** The one tool that needs a server is the exception, and it says so. Everything else works offline once loaded.

## Where it is

Feature-complete and in daily use locally. Not deployed publicly yet. Next: a public deployment and a search box that finds a tool by what you paste into it.
