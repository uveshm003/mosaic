---
# Fictional article, for the preview only. Flutter lists the latest three personal posts.
dummy: true
slug: dummy-one-codebase
type: essay
site: personal
profiles: [flutter]
title: Shipping one Flutter codebase to Android, iOS and Windows
date: 2026-11-30
tags: [flutter, desktop, architecture]
---
One codebase for three platforms sounds like a third of the work. It isn’t, but it is far less than three apps.

## What stays shared

Domain logic, state, the data layer, and about 90% of the UI. A Melos monorepo with a core package, a device SDK and one app per tier keeps the boundaries honest.

## What doesn’t

- **Input.** Windows users expect keyboard shortcuts, right-click menus and hover states.
- **Files.** Exports go to a save dialog on Windows and a share sheet on phones.
- **Bluetooth.** Each platform has its own quirks, so the BLE layer sits behind one interface with a platform implementation underneath.

## What I would tell a team starting now

Decide early which screens are "the same everywhere" and which are "adapted per platform", and write it down. Most of the pain comes from screens that were meant to be shared and quietly weren’t.
