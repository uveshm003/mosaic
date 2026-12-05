---
# TEARDOWN: taking apart another company's product. Copy to guide/content/posts/<slug>.md.
# Admin: Collections → Posts, Site = personal, Type = teardown, Profiles = product.
# The page shows "Independent analysis. Not affiliated with <subject>." automatically.

dummy: false
slug: why-checkout-takes-too-long  # [Slug] the page is /product/teardowns/<slug>
type: teardown                     # [Type] keep as is
site: personal                     # [Site] keep as is
profiles: [product]                # [Profiles] keep as is
title: Why checkout takes six taps too many   # [Title] the finding, as a sentence
subject: Company name              # [Subject] the company or product, exactly as it should be named
date: 2026-12-01                   # [Published at] YYYY-MM-DD, required; newest shows first
tags: [checkout, retention]        # [Tags] optional

journey:                           # [Canvas → Journey] the steps you walked through, 3-6
  - stage: Open
    they: Opens the app at lunch
    hurts: An offer pop-up first
    fix: Go straight to the last order
decisions:                         # [Canvas → Decisions] what you would decide, 1-3
  - question: Where should a returning user land?
    options: [The full feed, Their usual orders]
    chosen: Their usual orders
    why: One sentence on why.
compare:                           # [Canvas → Comparison] today vs proposed, 3 lines each
  beforeTitle: Today
  before: [Pop-up on open, Coupon hunt, Arrival time that jumps]
  afterTitle: Proposed
  after: [Usual orders first, Best coupon applied, One honest arrival time]
---
<!-- One paragraph: what you looked at and the question you asked. -->
A walk through …

## Who this is for

<!-- The users you are looking at, and what they want from the product. -->
Write it here.

## Where it hurts

<!-- The problems you found, each with what you saw. Screens, steps, numbers if public. -->
**First problem.** What happens and why it matters.

## What I would change

<!-- Numbered, concrete changes. -->
1. First change.
2. Second change.

## How I would measure it

<!-- The metric that would move, and how you'd test it. -->
Write it here.

## Risks

<!-- What could go wrong, or what the company would push back on. -->
Write it here.
