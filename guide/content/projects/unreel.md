---
# Overrides the real Unreel case study in the preview only (it has no write-up yet).
# Facts come from its summary and highlights; the wording is a draft to approve.
dummy: true
slug: unreel
team: Solo project
metrics:
  - label: Protection levels
    value: Pause, Budget, Hard block
  - label: Data leaving the phone
    value: None
journey:
  - stage: Open
    they: Opens Instagram to reply to a message
    hurts: The feed pulls them into Reels
    fix: DMs and search keep working
  - stage: Receive
    they: Gets a reel from a friend
    hurts: One reel turns into twenty
    fix: Allow one, block the scroll
  - stage: Drift
    they: Swipes to the next short video
    hurts: null
    fix: Unreel steps in on the short-form feed only
  - stage: Choose
    they: Sets a level per app
    hurts: All-or-nothing blockers get uninstalled
    fix: Pause, Budget or Hard block
decisions:
  - question: Block the whole app, or only the feed?
    options: [Block Instagram and YouTube entirely, Block only the short-form feed]
    chosen: Block only the short-form feed
    why: People need DMs, search and normal videos. Blocking everything gets the blocker uninstalled.
  - question: Where do detection rules live?
    options: [Hard-coded in the app, Versioned data tested against real layouts]
    chosen: Versioned data tested against real layouts
    why: The apps change their screens often. Rules as data can be updated and tested without rewriting code.
compare:
  beforeTitle: App timers
  before: [Block the whole app, Easy to ignore, Same limit for every app]
  afterTitle: Unreel
  after: [Blocks only Reels and Shorts, Allow one reel someone sent, A level per app]
---
## The idea

Instagram and YouTube are useful. Their short-form feeds are where the time goes. Unreel blocks Instagram Reels and YouTube Shorts while DMs, search and normal videos keep working.

## My role

A solo product: brief, design, build and testing.

## What it does

- **Recognises the short-form feed** with an AccessibilityService and steps in only there.
- **Per-app protection levels:** Pause adds a moment of friction, Budget allows a daily amount, Hard block stops the feed.
- **Allow one, block the scroll:** open the reel a friend sent you, without falling into the feed after it.
- **On-device only.** Nothing about what you watch leaves the phone.

## How it is built

Native Android in Kotlin and Jetpack Compose, with Hilt and WorkManager. The hard part is detection. Each app’s layout changes often, so detection rules are versioned data rather than code, and they are tested against captured screen layouts from real versions of each app.

## Key decisions

**Narrow beats total.** A blocker that breaks messaging gets uninstalled in a day. Targeting only the feed keeps the useful parts of each app working.

**Rules as data.** When a layout changes, the fix is a new rule version and a new test fixture, not a new architecture.

## Where it is

In development. Early debug builds already recognise the YouTube Shorts player. Next: Instagram Reels detection, the Budget level, and a first public build.
