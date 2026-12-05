---
# Fictional improvement proposal, for the preview only.
dummy: true
slug: dummy-one-cart
type: improvement-proposal
site: personal
profiles: [product]
title: One cart for two kinds of order
subject: Basketbay (a fictional grocery app)
date: 2026-08-18
tags: [grocery, checkout, quick commerce]
journey:
  - stage: Plan
    they: Builds the weekly shop
    hurts: Has to decide which cart first
    fix: One list for the whole week
  - stage: Add
    they: Adds milk for tonight
    hurts: Milk is only in the quick cart
    fix: One cart, each item tagged by speed
  - stage: Checkout
    they: Pays for both
    hurts: Two checkouts, two delivery fees
    fix: The cart splits itself at checkout
  - stage: Receive
    they: Gets the urgent items now, the rest tomorrow
    hurts: null
    fix: Two deliveries, one order history
decisions:
  - question: Who decides how an order is split?
    options: [The customer, by choosing a cart, The app, by item availability]
    chosen: The app, by item availability
    why: Customers think in shopping lists, not fulfilment models. The app knows which items can arrive in ten minutes.
compare:
  beforeTitle: Today
  before: [Two carts, Order built twice, Two checkouts]
  afterTitle: Proposed
  after: [One cart, Items tagged by how fast they arrive, One checkout that splits itself]
---
Quick delivery and scheduled delivery use two separate carts, so people build their order twice and pay twice. Basketbay is fictional; the split is common in quick commerce.

## The proposal

One cart. Each item shows how fast it can arrive. At checkout the cart splits itself into a quick delivery and a scheduled one, with one payment and one order history.

## Why it matters

The weekly shop is where grocery apps make most of their basket value, and the quick cart is where they win daily habits. Making people choose between them loses part of both.

## How it would work

- Item cards show a small "10 min" or "tomorrow" tag.
- Checkout shows two delivery slots with one total.
- Order history shows one order with two deliveries.

## Effort and risk

Mostly front-end and checkout work, plus a change to how orders are stored. The risk is confusing people who expect everything in ten minutes; the tags have to be clear before checkout, not after.

## How I would measure it

Basket size, the share of orders that include both speeds, and checkout completion.
