---
# Fictional teardown, for the preview only.
dummy: true
slug: dummy-lunch-orders
type: teardown
site: personal
profiles: [product]
title: Why lunch orders take six taps too many
subject: Tiffinly (a fictional food app)
date: 2026-11-20
tags: [food delivery, retention, checkout]
journey:
  - stage: Open
    they: Opens the app at lunch
    hurts: A splash screen and an offer pop-up first
    fix: Go straight to the last restaurant
  - stage: Choose
    they: Scrolls for something familiar
    hurts: Forty near-identical cards
    fix: A row of usual orders at the top
  - stage: Customise
    they: Removes onions, again
    hurts: The same changes every time
    fix: Remember changes per dish
  - stage: Pay
    they: Pays with UPI
    hurts: Two extra screens to find a coupon
    fix: Apply the best coupon on its own
  - stage: Wait
    they: Watches the map
    hurts: An arrival time that jumps around
    fix: One honest arrival time, updated rarely
decisions:
  - question: Where should a returning user land?
    options: [The full restaurant feed, Their usual orders]
    chosen: Their usual orders
    why: Most weekday lunch orders repeat. Showing them first saves the scroll and the decision.
  - question: Should users hunt for coupons?
    options: [A coupon page, Apply the best one automatically]
    chosen: Apply the best one automatically
    why: The coupon hunt adds two screens and some doubt. Applying the best one keeps the saving and drops the work.
  - question: How often should the arrival time change?
    options: [Every few seconds, Only when it moves by more than five minutes]
    chosen: Only when it moves by more than five minutes
    why: A number that jumps feels less trustworthy than one that is slightly less precise.
compare:
  beforeTitle: Today
  before: [Offer pop-up on open, Same customisations every time, Coupon hunt at checkout, Arrival time that jumps]
  afterTitle: Proposed
  after: [Usual orders first, Customisations remembered, Best coupon applied, One honest arrival time]
---
A walk through a weekday lunch order, screen by screen, to see where returning users lose time. Tiffinly is fictional; the patterns are common.

## Who this is for

Office workers who order lunch three or four times a week, mostly from the same two or three places. They are not browsing. They know what they want and want it in under a minute.

## Where it hurts

**The app treats every visit as a first visit.** It opens with a splash screen and an offer, then a long feed of restaurants sorted by promotion. The user’s usual order is four scrolls down, if it is there at all.

**Customisations are forgotten.** The same dish, the same changes, every single time.

**The coupon is a puzzle.** Checkout suggests there might be a better coupon, which sends people to a coupon page and back, and leaves them unsure they got the best price.

**The arrival time jumps.** It updates every few seconds, so people watch it instead of getting back to work.

## What I would change

1. Lead with usual orders for anyone who has ordered more than three times.
2. Remember customisations per dish and pre-fill them.
3. Apply the best coupon automatically and say so in one line.
4. Show one arrival time and change it only when it moves by more than five minutes.

## How I would measure it

Time from opening the app to a placed order for returning users, the share of orders placed from the usual-orders row, and checkout drop-off. A two-week test on a slice of returning users would show whether the shortcut row cannibalises discovery more than it helps.

## Risks

Restaurants pay for placement in the feed. Leading with usual orders reduces that inventory, so the proposal needs a business case, not just a UX one.
