---
# Fictional freelance case study, for the preview only.
dummy: true
slug: dummy-field-sales
title: Field sales app for an FMCG team
summary: An offline-first Flutter app for a 60-person sales team that visits shops, takes orders and records stock on the shelf, with a manager view that updates every evening.
kind: freelance
role: Took over an unfinished app, stabilised it and shipped the rest
team: Me, with the client’s in-house developer
start: 2026-06
end: 2026-09
platforms: [android]
tech: [Flutter, Dart, Hive, Firebase]
demoStatus: private
profiles: [freelance]
highlights:
  freelance:
    - Rescued an app another agency left half-built
    - Orders taken offline, synced at night
    - Crash-free sessions from about 80% to over 99%
metrics:
  - label: Crash-free sessions
    value: From about 80% to over 99%
  - label: Orders per rep per day
    value: Up from 9 to 14
---
## The client

A consumer-goods company whose sales reps visit small shops all day. A previous agency had started an app and stopped halfway: it crashed often, lost orders when the signal dropped, and the reps had gone back to paper.

## Where I started

A one-week audit before writing any code: what works, what crashes, what can be kept. The audit found three causes behind most of the crashes and an order queue that silently dropped entries when the phone went offline.

## What I built

- **An offline-first order flow.** Orders are saved on the phone with Hive first and synced when there is a signal, with a visible count of what is still waiting.
- **Shelf checks** with a photo and a quick count, so managers see what is actually in each shop.
- **A manager view** that updates every evening with orders, visits and shelf photos per rep.

## How it went

I paired with the client’s in-house developer from the first week, so the app had an owner on their side when I left. We shipped a stable build in three weeks and the remaining features over the next two months.

## What changed

Crash-free sessions went from about 80% to over 99%, and reps went from nine orders a day to fourteen, mostly because nothing had to be written twice.
