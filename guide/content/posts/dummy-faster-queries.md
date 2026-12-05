---
# Fictional article, for the preview only.
dummy: true
slug: dummy-faster-queries
type: essay
site: personal
profiles: [flutter]
title: What 30% faster local queries took
date: 2026-11-22
tags: [flutter, performance, objectbox]
---
The slow screen was not the chart. It was the query behind it.

## Finding it

Profiling showed most of the time spent loading a full log into memory to filter it in Dart. The database could have done the filtering; it was never asked to.

## Fixing it

- Indexes on the fields every screen filters by.
- Queries that return only what the screen shows, not whole objects.
- Paging for long logs, so the first screen appears before the rest loads.

## The result

About 30-35% faster on the screens people use most, with no change to the UI. The lesson: measure before you rewrite the widget.
