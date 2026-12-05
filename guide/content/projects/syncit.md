---
# Overrides the real SyncIT case study in the preview only. Facts come from the resume
# bullets, highlights and canvas already in the admin; the wording is a draft to approve.
dummy: true
slug: syncit
team: Me, with the firmware team, a QA engineer and a product owner on the customer side
metrics:
  - label: Manual settings effort
    value: About 99% less
  - label: Local queries
    value: 30-35% faster
  - label: Legacy apps replaced
    value: '5'
  - label: Platforms from one codebase
    value: Android, iOS, Windows
---
## The problem

Sensit’s gas-detection instruments were served by several separate legacy apps. Each instrument family had its own app, with its own way of connecting, downloading logs and exporting reports. Field technicians switched between apps during a single site visit, and support had to know which app went with which instrument.

Changing an instrument’s settings in production was the slowest part. More than fifty configuration options were set by hand, one menu at a time, for every unit that left the line. It was slow, and a single missed option meant a unit came back.

## My role

I was the primary developer, and with no dedicated product role on the team I also owned the product decisions: what goes in the first release, how the tiers split, and what we leave for later. I worked closely with the firmware team on the BLE protocol and with QA on release testing.

## What I built

- **One app for every supported instrument.** A Flutter platform in a Melos monorepo, shipping to Android, iOS and Windows from one codebase.
- **Two tiers on one codebase.** SyncIT Lite for offline field use, and SyncIT Plus with cloud sync, advanced reporting and integrations, built on a shared core package and a shared log-parsing SDK.
- **A device-communication layer** for BLE, Wi-Fi/LAN and serial: log download, parsing, visualisation, over-the-air firmware updates and multi-format export.
- **An offline-first ObjectBox store** with two-way cloud sync and reconciliation when the connection comes back.
- **Real-time charts, Gantt timelines and multi-template reports**, with scheduled reports on Windows.
- **An automated BLE settings-update system** that applies 50+ configuration options without anyone touching a menu.

## Key decisions

**Consolidate rather than maintain.** Keeping five apps alive meant five release trains and five sets of bugs. One cross-platform product is simpler for customers and gives the company one roadmap.

**Tier by need, not by feature count.** Field users need something that works with no signal; enterprise customers need sync and reporting. Two tiers on one codebase serve both without forking the product.

**Automate the riskiest manual step first.** The settings tool was built before the nicer reporting features, because it removed the most expensive mistakes.

## Technical notes

Large logs made the original database the bottleneck. Reworking the local schema and the query patterns made the app about 30-35% faster on the screens people use most. The release pipeline runs end to end across all three platforms through Azure DevOps, with AI-assisted automation added to speed up repetitive steps.

## What changed

One app instead of five, a clear free and paid split, and roughly 99% less manual effort when instruments are configured in production. Support no longer asks which app a customer is using.

## What I would do next

Move report templates to the server so new layouts ship without an app release, and add a guided first-connection flow for customers who have never paired an instrument.
