---
# Fictional teardown, for the preview only.
dummy: true
slug: dummy-onboarding
type: teardown
site: personal
profiles: [product]
title: The onboarding that asks for everything
subject: Kitebank (a fictional fintech app)
date: 2026-10-12
tags: [onboarding, fintech, activation]
journey:
  - stage: Install
    they: Downloads the app after an ad
    hurts: null
    fix: The ad’s promise shown again on the first screen
  - stage: Sign up
    they: Enters phone and OTP
    hurts: null
    fix: Keep it as it is
  - stage: Verify
    they: Adds PAN, address and a photo
    hurts: Required before seeing anything
    fix: Let them look around first
  - stage: Profile
    they: Answers income and goals questions
    hurts: Feels like a loan application
    fix: Ask later, when it changes something
  - stage: Permissions
    they: Is asked for contacts and notifications
    hurts: No reason given
    fix: Ask at the moment it helps
decisions:
  - question: What must happen before a user sees the app?
    options: [Full KYC first, Phone and OTP only]
    chosen: Phone and OTP only
    why: People commit after they see value. Regulation needs KYC before money moves, not before the home screen.
  - question: When should the app ask for contacts?
    options: [During onboarding, The first time someone splits a bill]
    chosen: The first time someone splits a bill
    why: A permission with a visible reason gets accepted; one without a reason gets denied and never asked again.
compare:
  beforeTitle: Today
  before: [Eleven screens before the balance, Contacts asked with no reason, Goals questions up front]
  afterTitle: Proposed
  after: [Three screens to the home page, Permissions asked in context, Goals asked when useful]
---
Eleven screens before a new user sees their balance. Which ones earn their place? Kitebank is fictional; the pattern is everywhere in Indian fintech.

## What the screens ask

Name, phone, OTP, PAN, address, a selfie, income, goals, notifications, contacts and a referral code, in that order, before the home screen.

## Where people drop

The steep drop is at the selfie and at income. Both feel like a loan application to someone who only wanted to try a savings pot. The contacts request, with no explanation, is denied by most people and then can never be asked again.

## What could wait

- **Before the home screen:** phone and OTP. That is enough to show the app.
- **Before money moves:** PAN, address and the selfie, which regulation requires.
- **When it is useful:** goals when someone opens savings, contacts when someone splits a bill, notifications after the first transaction.

## How I would measure it

Activation rate (first deposit within seven days), drop-off per screen, and the permission acceptance rate for contacts and notifications when asked in context.

## Risks

Letting people in before KYC means some will never complete it. That is fine if the home screen is designed to make the first deposit the obvious next step.
