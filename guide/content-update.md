# Mosaic production content update (2026-11-28)

Changes for uveshm003.github.io. All of them are production content in the Neon `main` branch, made in the
Payload admin (`pnpm cms:prod`) or the Local API, then shipped with the deploy workflow
(`gh workflow run deploy.yml -R uveshm003/mosaic`).

Goal: lead with Flutter, native Android and feature ownership, not hardware. The hardware work stays, but not
as the headline. Job search: product or feature ownership roles; Bengaluru, Hyderabad, Pune or Mumbai first,
then Ahmedabad, or remote.

## 1. Person global

| Field | Now | New |
|---|---|---|
| Name | Uvesh Menpurwala | Uvesh Menpur (decided 2026-11-19, never changed in the admin) |
| Role line | Software engineer · Flutter, mobile and full-stack | Software engineer · Flutter and native Android, plus full-stack |
| Tagline (root) | Apps for phones, desktops, delivery robots and gas-detection instruments. | Flutter and native Android apps, owned from the first sketch to the release. |
| Location line | Based in Ahmedabad, open to relocation | Based in Ahmedabad · open to Bengaluru, Hyderabad, Pune, Mumbai and remote |
| About, first paragraph | …mostly in Flutter across mobile and desktop, with native Android, hardware and backend work alongside it. | …mostly in Flutter across mobile and desktop, with native Android and backend work alongside it. |

## 2. Profile wording

| Profile | Field | Now | New |
|---|---|---|---|
| Flutter | Tagline | Flutter across Android, iOS, Windows and macOS, with native Android and BLE hardware. | Flutter across Android, iOS, Windows and macOS, with native Android in Kotlin and Jetpack Compose. |
| Freelance | Mobile apps service | …with native Android where the hardware needs it. | …with native Android where a feature needs it. |

## 3. Featured work order (Flutter profile)

SyncIT → Anchor → QuickServe → SpeakUp → Unreel → Odigo (Odigo moves from first to last).

## 4. New project: Anchor

- **Title / slug:** Anchor / `anchor`
- **Kind:** personal · **Confidentiality:** public · **Demo status:** repo-only · **Platforms:** android
- **Role:** Sole developer and product owner · **Period:** from Nov 2026, ongoing
- **Summary:** Tap your phone on an NFC sticker or a printed QR code to start a focus mode that blocks the apps you
  choose; to end it, walk back and tap the anchor again. Runs entirely on the device, with no INTERNET permission.
- **Highlights:**
  - Owned it from a written product brief and a public roadmap to two pre-releases (v0.1.0 and v0.2.0): modes,
    app blocking, NFC and QR anchors, lost-anchor recovery and emergency unlocks.
  - 27 Gradle modules on shared convention plugins, with Hilt, Room, DataStore and WorkManager.
  - Roborazzi screenshot tests, Kover coverage, and a build check that fails CI if any dependency adds the
    INTERNET permission. Big calls are written down as architecture decision records.
- **Tech:** Kotlin, Jetpack Compose, Hilt, Room, WorkManager, NFC (create Tech entries that don't exist yet)
- **Links:** repo https://github.com/uveshm003/anchor-android
- **Metrics (for approval):** Latest release: v0.2.0 pre-release · Gradle modules: 27
- **Listed on:** Flutter (featured) and Product
- **Resume variants:** android, product-company

## 5. New project: Unreel

- **Title / slug:** Unreel / `unreel`
- **Kind:** personal · **Confidentiality:** public · **Demo status:** repo-only · **Platforms:** android
- **Role:** Sole developer and product owner · **Period:** from Nov 2026, ongoing
- **Summary:** Blocks Instagram Reels and YouTube Shorts while DMs, search and normal videos keep working. An
  AccessibilityService recognises only the short-form feed and steps in there.
- **Highlights:**
  - Per-app protection levels (Pause, Budget, Hard block) and "allow one, block the scroll" for reels people send you.
  - Detection rules are versioned data, tested against real screen layouts.
  - On-device only. Early debug builds already recognise the YouTube Shorts player.
- **Tech:** Kotlin, Jetpack Compose, AccessibilityService, Hilt, WorkManager
- **Links:** repo https://github.com/uveshm003/unreel-android
- **Listed on:** Flutter and Product
- **Resume variants:** android, product-company

## 6. Experience: Halma India PLC (SyncIT)

Add these to the bullets, phrased the same way as the rest. "AI-assisted" stands in for "Claude Code", because
the site doesn't name it.

- Replaced 5 legacy apps with one product in two tiers (Lite and Plus).
- Built the offline-first ObjectBox store with two-way cloud sync and reconciliation on reconnect.
- Built real-time charts, Gantt timelines and multi-template reports.
- Own releases on all three platforms through Azure DevOps; plan, size and distribute the team's work in Wrike;
  mentor junior engineers.
- Built a custom LLM agent harness and n8n automations the team uses, and introduced the BMAD and GSD agentic
  workflows.
