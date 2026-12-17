---
dummy: true
slug: dummy-courier-import
title: A parcel import that can resume
summary: A sample dispatch dashboard shows which rows of a courier manifest were accepted, which need attention and when it is safe to retry.
profiles: [fullstack]
kind: personal
role: API and dashboard developer
start: 2026-07
end: 2026-09
platforms: [web]
tech: [TypeScript, PostgreSQL, Next.js]
highlights:
  fullstack:
    - Track each manifest from upload through validation to dispatch.
    - Retry a corrected row without booking the other parcels twice.
---
## The interrupted upload

In this fictional dispatch office, a clerk uploads a manifest just before the afternoon collection. The browser loses its connection halfway through. A single success or failure message gives the clerk no way to tell which parcels have entered the queue.

## Following one parcel

The upload receives a manifest ID. The worker records a result for each row using that ID and the row number. The dashboard shows accepted rows alongside the original text and the reason each rejected row failed.

## Checking recovery

The review scenario uses twelve rows. Two have missing postcodes. After correcting them, the clerk resubmits the two rows and sees twelve accepted parcels under the original manifest ID.
