---
# Overrides the real SpeakUp case study in the preview only. The first sections keep the real
# write-up; the rest extends it from the resume bullets and highlights. Draft to approve.
dummy: true
slug: speakup
team: Solo project
start: 2025-04
metrics:
  - label: Practice cards
    value: '242'
  - label: Features
    value: '11'
  - label: Account or internet needed
    value: None
journey:
  - stage: Open
    they: Opens the app for a quick practice
    hurts: Login screens and loading spinners
    fix: Straight into a session, offline
  - stage: Draw
    they: Draws a card with a prompt
    hurts: Blank-page panic
    fix: A clear prompt and a visible timer
  - stage: Speak
    they: Talks for the time limit
    hurts: No way to hear yourself
    fix: Record on the device
  - stage: Review
    they: Plays it back
    hurts: null
    fix: Self-review, kept on the phone
---
## The problem

Speaking practice works best as short, repeatable drills: a prompt, a time limit and a way to listen back. Most language apps need a connection, an account or a subscription before you can start.

SpeakUp works entirely offline, so a session is never held up by a connection, a login or a server.

## The approach

- **Timed card-draw sessions.** Draw a prompt, speak until the timer ends, then listen back.
- **Fully offline, no account.** Open the app and practise.
- **On-device recording and self-review.** Nothing is uploaded.

## How it is built

Flutter for Android and iOS on a feature-based architecture across 11 features, with BLoC for state and GoRouter for navigation. Storage is chosen per access pattern: ObjectBox for the 242-card deck and session history, Hive for light settings.

## Key decision

**No account, no friction.** Every screen between opening the app and speaking is a reason to skip practice. Removing the account removed the biggest one.

## Where it is

In active development; not in the stores yet. Next: streaks that don’t punish missed days, and a set of cards for job interviews.
