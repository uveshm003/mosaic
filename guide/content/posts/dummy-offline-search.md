---
# Fictional improvement proposal, for the preview only.
dummy: true
slug: dummy-offline-search
type: improvement-proposal
site: personal
profiles: [product]
title: Offline-first search for a field-service app
subject: Fieldkit (a fictional field-service app)
date: 2026-09-05
tags: [offline, field service, search]
journey:
  - stage: Arrive
    they: Reaches a basement plant room
    hurts: The signal drops
    fix: Recent jobs are already on the phone
  - stage: Find
    they: Searches for the customer’s equipment
    hurts: Search spins, then fails
    fix: Search runs on the device
  - stage: Work
    they: Logs the fix and takes photos
    hurts: Notes typed twice later
    fix: Saved locally, queued to sync
  - stage: Leave
    they: Walks back to the street
    hurts: null
    fix: Everything syncs on its own
decisions:
  - question: How much data lives on the phone?
    options: [Everything, The last 30 days of jobs and the technician’s customers]
    chosen: The last 30 days of jobs and the technician’s customers
    why: Enough to cover almost every visit, small enough to stay fast on mid-range phones.
compare:
  beforeTitle: Today
  before: [Search needs a signal, Notes written on paper, Retyped at the van]
  afterTitle: Proposed
  after: [Search works anywhere, Notes saved on the phone, Synced when the signal returns]
---
Technicians lose signal in basements and plant rooms, which is exactly where the equipment is. The app stops finding customers at the moment they are needed. Fieldkit is fictional; the problem is not.

## The proposal

Keep the last 30 days of jobs, and every customer the technician is assigned to, on the device. Search runs locally, notes and photos are saved locally, and everything syncs in the background when the signal returns, with a visible count of what is still waiting.

## Why now

Support tickets about "search not working" peak on weekdays between 10 and 4, when most visits happen. They are not search bugs. They are signal problems.

## How it would work

- A local index of jobs and customers, refreshed every time the app syncs.
- A queue for writes, with conflicts resolved by the server and shown to the technician only when they matter.
- A small "waiting to sync" badge, so nobody wonders whether their notes were saved.

## Effort and risk

About six weeks for a small team. The main risk is sync conflicts when two people edit the same job; most jobs have one technician, so conflicts would be rare and can be shown plainly.

## How I would measure it

Searches that fail, notes entered after the visit rather than during it, and time on site.
