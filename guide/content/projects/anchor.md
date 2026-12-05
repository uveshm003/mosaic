---
# Overrides the real Anchor case study in the preview only (it has no write-up yet).
# Facts come from its summary, highlights and metrics; the wording is a draft to approve.
dummy: true
slug: anchor
team: Solo project
journey:
  - stage: Decide
    they: Wants an hour without distractions
    hurts: Willpower runs out in minutes
    fix: Pick a mode with the apps to block
  - stage: Start
    they: Taps the phone on an NFC sticker or a QR code
    hurts: Timers are easy to cancel
    fix: The anchor starts the mode
  - stage: Focus
    they: Opens a blocked app out of habit
    hurts: Blockers are one tap from off
    fix: A blocking screen that only the anchor clears
  - stage: Finish
    they: Walks back to the anchor and taps again
    hurts: null
    fix: Ending takes a few steps, on purpose
  - stage: Recover
    they: Loses the sticker, or needs the phone urgently
    hurts: Locked out with no way back
    fix: Lost-anchor recovery and emergency unlocks
decisions:
  - question: How hard should it be to end a focus mode?
    options: [A button in the app, A physical anchor somewhere else]
    chosen: A physical anchor somewhere else
    why: The walk to the anchor is the friction that makes the mode stick.
  - question: Does the app need the internet?
    options: [Cloud sync and accounts, Everything on the device]
    chosen: Everything on the device
    why: A focus tool has no reason to send anything anywhere. CI fails if a dependency adds the INTERNET permission.
compare:
  beforeTitle: Typical app blocker
  before: [Turned off in one tap, Needs an account, Sends usage data]
  afterTitle: Anchor
  after: [Ends only at the anchor, No account, No INTERNET permission]
---
## The idea

Most app blockers fail for the same reason: turning them off is as easy as turning them on. Anchor moves the off switch somewhere physical. You tap your phone on an NFC sticker or a printed QR code to start a focus mode, and to end it you have to walk back and tap the same anchor again.

## My role

Anchor is mine end to end. I wrote the product brief, published a roadmap, and built and shipped two pre-releases, v0.1.0 and v0.2.0.

## What it does

- **Modes** that block the apps you choose, started from an anchor.
- **NFC and QR anchors**, so a sticker on the fridge or a printed code on the desk works the same way.
- **Lost-anchor recovery** for when the sticker goes missing, and **emergency unlocks** for when you really need the phone.
- **On-device only.** No account, no analytics, no INTERNET permission at all.

## How it is built

Anchor is native Android in Kotlin and Jetpack Compose, split into 27 Gradle modules on shared convention plugins. Hilt wires it together, Room and DataStore hold modes and settings, and WorkManager handles scheduled work.

Testing is part of the build, not an afterthought: Roborazzi screenshot tests, Kover coverage, and a build check that fails CI if any dependency adds the INTERNET permission. Big calls are written down as architecture decision records, so the reasons survive the code.

## Key decisions

**Friction is the feature.** Every design choice protects the walk to the anchor. The emergency unlock exists, but it is slow and deliberate.

**Privacy enforced by the build.** A promise in a README is easy to break by accident with one new library. A failing CI check is not.

## Where it is

Two pre-releases are out on GitHub. Next: scheduled modes, a home-screen widget, and a Play Store release.
