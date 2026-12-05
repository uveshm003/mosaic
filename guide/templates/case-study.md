---
# CASE STUDY (a project). Copy to guide/content/projects/<slug>.md.
# Admin: Collections → Projects. Each field below names its admin field in [brackets].
# A slug that matches an existing project overrides only the fields you keep.

dummy: false                      # true = placeholder; false = your own words

slug: my-app                      # [Slug] lowercase-with-dashes; the page is /<portfolio>/<slug>
title: My App                     # [Title] the product's name, short
summary: >-                       # [Summary] one or two sentences: what it is and who it's for.
  A Flutter app that helps … do … without …. Shown on cards and at the top of the case study.

kind: personal                    # [Kind] work | freelance | personal | open-source
employer:                         # [Employer] for work projects only, e.g. Halma India PLC
role: Sole developer              # [Role] your part, e.g. "Primary developer, owning product decisions"
team: Solo project                # [Team] e.g. "Me, with two backend engineers and a designer"
start: 2026-01                    # [Period → Start] YYYY-MM
end:                              # [Period → End] YYYY-MM; leave empty while ongoing
platforms: [android, ios]         # [Platforms] android | ios | web | macos | windows | linux
tech: [Flutter, Dart, Firebase]   # [Tech] names from the Tech list; new names are added as tools
demoStatus: repo-only             # [Demo status] live | demo-build | video | repo-only | private
links:                            # [Links] leave empty for private work
  repo: https://github.com/…      # [Links → Repo]
  live:                           # [Links → Live]
  video:                          # [Links → Video]
  # store:                        # [Links → Store] uncomment to set store badges:
  #   - { store: play-store, url: https://… }   # app-store | play-store | microsoft-store | mac-app-store | other
# Links you leave out keep their value from the admin.

profiles: [flutter, product]      # [Profiles] where it appears: flutter | product | freelance | fullstack

highlights:                       # [Overrides → <profile> → Highlights] 2-4 short lines per portfolio
  flutter:
    - 14 screens on one design system
    - Works offline, syncs when back online
  product:
    - Took it from proof of concept to release
order:                            # [Overrides → <profile> → Order] optional; lower comes first
  flutter: 1
featured: []                      # [Overrides → <profile> → Featured] portfolios to feature it on

metrics:                          # [Metrics] only numbers you can stand behind
  - label: Crash-free sessions
    value: 99.5%
  - label: Time to first release
    value: 8 weeks

# The canvas: shown on Product case studies. Delete what you don't have.
journey:                          # [Canvas → Journey] the user's steps, 3-6 of them
  - stage: Open                   # [Stage] one word
    they: Opens the app to …      # [User does]
    hurts: It takes too long to … # [Pain] optional
    fix: What you changed         # [Fix]
decisions:                        # [Canvas → Decisions] 1-3 real calls you made
  - question: Keep the old app or start again?
    options: [Patch the old app, Rebuild in Flutter]
    chosen: Rebuild in Flutter     # must match one option
    why: One sentence on why.
compare:                          # [Canvas → Comparison] before/after, 3 short lines each
  beforeTitle: Before
  before: [Three apps, Settings by hand, No offline mode]
  afterTitle: After
  after: [One app, Settings applied automatically, Works offline]

# Architecture diagrams (Full-stack) are drawn in the admin under [Architecture].
---
## The problem

<!-- Who had the problem, and what it cost them. Two short paragraphs. -->
Write it here.

## My role

<!-- What you owned: decisions, code, people. Be specific about your part on a team. -->
Write it here.

## What I built

<!-- 3-6 bullets: the main pieces, each with the reason it exists. -->
- **First piece.** What it does and why.
- **Second piece.** What it does and why.

## Key decisions

<!-- 1-3 calls you made, the options, and why. Mirrors the decisions above. -->
**Decision in one line.** Why.

## Technical notes

<!-- The interesting engineering: architecture, performance, testing, the bug worth remembering. -->
Write it here.

## What changed

<!-- The outcome. Numbers if you have them, otherwise what people can do now. -->
Write it here.

## What I would do next

<!-- Optional: one or two things, honestly. -->
Write it here.
