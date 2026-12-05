---
# IMPROVEMENT PROPOSAL: a change you'd make to an existing product.
# Copy to guide/content/posts/<slug>.md.
# Admin: Collections → Posts, Site = personal, Type = improvement-proposal, Profiles = product.
# The page shows "Independent analysis. Not affiliated with <subject>." automatically.

dummy: false
slug: offline-search                # [Slug] the page is /product/proposals/<slug>
type: improvement-proposal          # [Type] keep as is
site: personal                      # [Site] keep as is
profiles: [product]                 # [Profiles] keep as is
title: Offline-first search for a field app   # [Title] the proposal, as a short phrase
subject: Company name               # [Subject] the company or product
date: 2026-12-01                    # [Published at] YYYY-MM-DD, required; undated posts are left out of lists
tags: [offline, search]             # [Tags] optional

journey:                            # [Canvas → Journey] the steps the proposal changes
  - stage: Find
    they: Searches for a customer
    hurts: Search fails with no signal
    fix: Search runs on the device
decisions:                          # [Canvas → Decisions] the main design call
  - question: How much data lives on the phone?
    options: [Everything, The last 30 days]
    chosen: The last 30 days
    why: One sentence on why.
compare:                            # [Canvas → Comparison] today vs proposed
  beforeTitle: Today
  before: [Needs a signal, Notes on paper]
  afterTitle: Proposed
  after: [Works anywhere, Notes saved on the phone]
---
<!-- One paragraph: the problem in the product today, in plain words. -->
Write it here.

## The proposal

<!-- What you would build, in two or three sentences. -->
Write it here.

## Why now

<!-- The evidence: what you noticed, public data, reviews, your own use. -->
Write it here.

## How it would work

<!-- Bullets: the pieces of the change. -->
- First piece.
- Second piece.

## Effort and risk

<!-- A rough size, the main risk, and how you'd reduce it. -->
Write it here.

## How I would measure it

<!-- The metric that would move. -->
Write it here.
