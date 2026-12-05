---
# BRAND POST. Copy to guide/content/posts/<slug>.md.
# Admin: Collections → Posts, Site = brand.
#
# type, and what each one gets on the page:
#   essay             an argument in your own voice
#   brand-breakdown   "Brand analyses": set `subject`; adds "Independent analysis. Not affiliated with …"
#   campaign-concept  adds "Concept, not commissioned work." automatically
#   book-notes        set `references` to the book
#   research-note     set `references` to your sources
#   video             set `youtube`; the page leads with the player

dummy: false
slug: a-name-is-a-promise           # [Slug] the page is /brand/<type folder>/<slug>
type: essay                         # [Type] see above
site: brand                         # [Site] keep as is
title: A name is a promise you can say out loud   # [Title] shown in italic on the poster
date: 2026-12-01                    # [Published at] YYYY-MM-DD, required; newest shows first
subject:                            # [Subject] brand analyses: the brand, exactly as named
series:                             # [Series] optional: posts with the same series are grouped and numbered
tags: [naming]                      # [Tags] optional
youtube:                            # [YouTube URL] videos only
references:                         # [References] book notes and research notes
  - title: Book title, Author
    url: https://…
---
<!-- First paragraph: it shows under the title on the large poster, so make it count. -->
Write it here.

## The tension

<!-- For analyses and campaigns: what people want, and what gets in the way. For essays: the claim. -->
Write it here.

## The move

<!-- What the brand did, or what you propose. Bullets work well. -->
- First move.
- Second move.

## Why it works

Write it here.

## What others can take from it

<!-- The lesson, in two or three lines. -->
Write it here.
