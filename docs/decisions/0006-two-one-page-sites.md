# 0006. Two one-page sites, Flutter and Product

Date: 2026-12-29
Status: Accepted. Narrows ADR 0005: only the Flutter and Product sites are published.

## Context

- Five public portfolios split the attention of someone hiring, and most of the text was repeated between them.
- Uvesh is applying for SDE-2 (Flutter, native Android) and associate product manager roles. The other three sites don't serve either.

## Decision

- The Flutter and Product sites are one page each (`packages/web/src/views/OnePage.tsx`): facts, about, products, experience, personal projects, skills and contact. Product adds its decisions as tables, Flutter adds open source and the Lab. Side space, column, side space are 2 : 5 : 2 on a wide window.
- Text still comes from the CMS. On these sites the hero's text is the About list (one bullet per line), its status is the line under Skills, and its pin badge follows the location. A decision's "why" becomes a table when each line is written as `Label: text`.
- The Resume link opens a PDF in the app's `public/`, a copy without a phone number.
- Old addresses (`/projects/...`, `/blogs/...`, `/resume`) redirect through each app's `vercel.json`.
- The Full-stack, Freelance and Brand sites are offline. Their code and content stay, CI still builds them, and their addresses send a temporary redirect to the Flutter site (`.github/scripts/forward-site.sh`).

## Consequences

- To bring a site back: enable its profile in the admin, add its build filter and `deploy-site.sh` step to `deploy.yml`, and take it out of the `forward-site.sh` step.
- A new resume needs its PDF replaced in both apps.
