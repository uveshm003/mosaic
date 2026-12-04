# Content reference

Everything on the site, page by page. Generated from `snapshot.preview.json` on 2026-12-04 by `guide/preview/content-reference.mjs`. Regenerate with `bash guide/preview/preview.sh`.

Items marked **[DUMMY]** are placeholders from `guide/preview/dummy.mjs`. They show only in the local preview; production builds refuse them. Replace each with your own content in the admin (`pnpm cms:prod`), then delete it from `dummy.mjs`.

Real content lives in Payload (Neon Postgres). Text that is written into the page code, not the admin, is marked *(in code)*.

## You (shared by every page)

- **Name:** Uvesh Menpur
- **Headline 1:** Software engineer · Flutter and native Android, plus full-stack (the role line)
- **Headline 2:** Based in Ahmedabad · open to Bengaluru, Hyderabad, Pune, Mumbai and remote (the availability line)
- **Location:** Ahmedabad, India
- **Contact links:** Email (mailto:uveshmenpur.03@gmail.com) · LinkedIn (https://www.linkedin.com/in/muhammaduvesh/) · GitHub (https://github.com/uveshm003)

**About:**

> I’m a software engineer with about three years of experience, mostly in Flutter across mobile and desktop, with native Android and backend work alongside it.
> I think about the product as well as the code, and I’d rather bring a solution than a problem. I like exploring new tools and doing R&D, I take ownership of what I ship, and I work well in a team.

## Profiles

| Profile | Live | Title | Tagline |
|---|---|---|---|
| root | yes |  | Flutter and native Android apps, owned from the first sketch to the release. |
| flutter | yes | Flutter | Flutter across Android, iOS, Windows and macOS, with native Android in Kotlin and Jetpack Compose. |
| product | yes | Product | Taking products from proof of concept to release. |
| freelance | yes | Freelance | Mobile apps, web apps and backends, built end to end. |
| fullstack | yes | Full-stack | Backends, APIs and the apps on top of them. |

## Hub (`/`)

- Name, headline, the root tagline and the availability line; buttons: Email me, GitHub.
- Portfolio cards: each portfolio’s tagline, plus a contents line *(in code)*: Flutter "Case studies, demo lab, writing"; Product "Case studies, teardowns, proposals"; Freelance "Services, selected work, contact"; Full-stack "Systems, architecture, demo admin"; Brand & Marketing "Brand strategy, positioning and campaign analysis" / "Essays, brand analyses, campaign concepts".
- About (the About text above) with Based in, Availability and Email.
- Terminal ("Prefer a terminal?") and Contact (your contact links).

## Flutter (`/flutter`, `/flutter/lab`, `/flutter/<project>`)

### Selected work (each opens a case study)

#### SyncIT

A cross-platform Flutter platform for Sensit’s gas-detection instruments that consolidates several legacy apps into one product, in two tiers: Lite for offline field use and Plus with cloud sync, reporting and integrations.

- Role: Primary developer, owning product decisions with no dedicated product role
- Kind: work
- Demo status: private
- Platforms: android, ios, windows
- Period: Oct 2025 – now
- Tech: Flutter, Dart, Melos, BLE, ObjectBox

#### Anchor

Tap your phone on an NFC sticker or a printed QR code to start a focus mode that blocks the apps you choose; to end it, walk back and tap the anchor again. Runs entirely on the device, with no INTERNET permission.

- Role: Sole developer and product owner
- Kind: personal
- Demo status: repo-only
- Platforms: android
- Period: Nov 2026 – now
- Tech: Kotlin, Jetpack Compose, Hilt, Room, WorkManager, NFC
- Highlights here: Owned it from a written product brief and a public roadmap to two pre-releases (v0.1.0 and v0.2.0): modes, app blocking, NFC and QR anchors, lost-anchor recovery and emergency unlocks. · 27 Gradle modules on shared convention plugins, with Hilt, Room, DataStore and WorkManager. · Roborazzi screenshot tests, Kover coverage, and a build check that fails CI if any dependency adds the INTERNET permission. Big calls are written down as architecture decision records.
- Metrics: Latest release: v0.2.0 pre-release · Gradle modules: 27

#### QuickServe

A two-sided home-services marketplace: a Flutter app where customers book and pay for a service, and a Spring Boot backend that dispatches each order to service partners.

- Role: Designed and built the client and the backend
- Kind: personal
- Demo status: private
- Platforms: android
- Tech: Flutter, Dart, Spring Boot, Java, MySQL, Redis, AWS SQS, Razorpay, Firebase
- Highlights here: 14 screens on one design system · Five-tab shell that keeps each tab’s state and scroll · OTP login and Razorpay checkout

#### SpeakUp

An offline-first Flutter app for practising spoken English in timed card-draw sessions. No account and no internet needed.

- Role: Sole developer
- Kind: personal
- Demo status: repo-only
- Platforms: android, ios
- Tech: Flutter, Dart, BLoC, ObjectBox, Hive, GoRouter
- Highlights here: Works fully offline, with no account · 11 features on a layered architecture · ObjectBox and Hive, chosen per access pattern

#### Unreel

Blocks Instagram Reels and YouTube Shorts while DMs, search and normal videos keep working. An AccessibilityService recognises only the short-form feed and steps in there.

- Role: Sole developer and product owner
- Kind: personal
- Demo status: repo-only
- Platforms: android
- Period: Nov 2026 – now
- Tech: Kotlin, Jetpack Compose, AccessibilityService, Hilt, WorkManager
- Highlights here: Per-app protection levels (Pause, Budget, Hard block) and "allow one, block the scroll" for reels people send you. · Detection rules are versioned data, tested against real screen layouts. · On-device only. Early debug builds already recognise the YouTube Shorts player.

#### Odigo

An advertising robot with two mirrored displays and central control, with its app built in Flutter on ROS SDK, platform channels and Socket.IO.

- Role: Developer
- Kind: work
- Demo status: private
- Platforms: android
- Tech: Flutter, ROS SDK, Socket.IO

### Experience

#### Software Engineer, Halma India PLC (Sensit Technologies)

Oct 2025 – now · Ahmedabad, India

- Architected SyncIT, a cross-platform Flutter platform (Android, iOS, Windows) in a Melos monorepo that consolidated several legacy applications into one product, and drove it from proof of concept to a production-ready release.
- Designed an automated BLE settings-update system spanning 50+ instrument configuration options, cutting manual production effort by roughly 99% alongside the firmware team.
- Lifted app performance by about 30-35% by reworking the local database schema and query patterns.
- Built two product tiers from one codebase, SyncIT Lite (offline-first field use) and SyncIT Plus (cloud sync, advanced reporting, premium integrations), on a shared core package and log-parsing SDK.
- Engineered the device-communication layer (BLE, Wi-Fi/LAN, serial) for log download, parsing, visualization, over-the-air firmware updates, and multi-format export.
- Owned the end-to-end release pipeline across platforms and added n8n and AI-assisted automation to accelerate delivery.
- Replaced 5 legacy apps with one product in two tiers (Lite and Plus).
- Built the offline-first ObjectBox store with two-way cloud sync and reconciliation on reconnect.
- Built real-time charts, Gantt timelines and multi-template reports.
- Own releases on all three platforms through Azure DevOps; plan, size and distribute the team's work in Wrike; mentor junior engineers.
- Built a custom LLM agent harness and n8n automations the team uses, and introduced the BMAD and GSD agentic workflows.

#### Flutter Developer, Kaymatech (Cross-platform product studio)

Jan 2025 – Sept 2025 · Ahmedabad, India

- Shipped 12-15 cross-platform apps (Android, iOS, macOS, Windows) across the full lifecycle, and cut about a day of setup per app against a two-week release cadence.
- Built the company's entire Windows in-app purchase infrastructure, opening a new revenue channel, and extended it into a web-purchase experiment on RevenueCat's web support.
- Averaged roughly 4-5K installs per app at a 5-6% paid-conversion rate across the portfolio.

#### Junior Mobile Consultant, Kody Technolabs (Software and robotics products)

Sept 2023 – Jan 2025 · Ahmedabad, India

- Core developer on Dasher, a 9-panel delivery robot; built the advertisement panel with dynamic content scheduling and remote file transfer to the robot.
- Delivered Odigo, a dual-display advertising robot, wiring the Flutter app to robot hardware through ROS SDK, platform channels, and Socket.IO.
- Enabled device-to-device communication over BLE and Android's Nearby Connections API, bridging native Android and Flutter.

### Skills & stack (Flutter variant)

- **Languages:** Dart, Kotlin, Java, Swift, TypeScript, JavaScript, SQL, Python
- **Mobile:** Flutter (Android, iOS, Windows, macOS, Web), Platform Channels, BLE, ROS SDK, native Android/iOS
- **Architecture:** Clean Architecture, DDD, MVVM, Melos monorepo, BLoC, Riverpod, Provider
- **Backend & APIs:** Node.js, NestJS, Express, REST, WebSocket, Socket.IO, JWT
- **Databases:** ObjectBox, Hive, SQLite, Firebase, MongoDB, PostgreSQL, SQL Server
- **Tooling & Delivery:** Git, GitHub Actions, CI/CD, Postman, n8n, RevenueCat, Razorpay, AI-assisted development

### Writing (latest three personal posts)

- Why lunch orders take six taps too many (Nov 2026) **[DUMMY]**
- Shipping one Flutter codebase to Android, iOS and Windows (Nov 2026) **[DUMMY]**
- The onboarding that asks for everything (Oct 2026) **[DUMMY]**

### Lab (`/flutter/lab`)

- Demo lab: four Flutter web demos *(in code: `demos/flutter`)*: Animation lab, Device dashboard, State visualiser, Hot reload.
- Playground: Flutter’s counter app in the browser *(in code)*.
- Terminal: answers from your name, about, projects, skills, experience and links.

## Product (`/product`)

- Memo header *(in code)*: To "Product teams, and engineering teams that care about product"; Re "How I decide what to build".
- Headline *(in code)*: "Product judgement, with the engineering to ship it."

### Case studies

#### Anchor

Tap your phone on an NFC sticker or a printed QR code to start a focus mode that blocks the apps you choose; to end it, walk back and tap the anchor again. Runs entirely on the device, with no INTERNET permission.

- Role: Sole developer and product owner
- Kind: personal
- Demo status: repo-only
- Platforms: android
- Period: Nov 2026 – now
- Tech: Kotlin, Jetpack Compose, Hilt, Room, WorkManager, NFC
- Highlights here: Owned it from a written product brief and a public roadmap to two pre-releases (v0.1.0 and v0.2.0): modes, app blocking, NFC and QR anchors, lost-anchor recovery and emergency unlocks. · 27 Gradle modules on shared convention plugins, with Hilt, Room, DataStore and WorkManager. · Roborazzi screenshot tests, Kover coverage, and a build check that fails CI if any dependency adds the INTERNET permission. Big calls are written down as architecture decision records.
- Metrics: Latest release: v0.2.0 pre-release · Gradle modules: 27

#### Unreel

Blocks Instagram Reels and YouTube Shorts while DMs, search and normal videos keep working. An AccessibilityService recognises only the short-form feed and steps in there.

- Role: Sole developer and product owner
- Kind: personal
- Demo status: repo-only
- Platforms: android
- Period: Nov 2026 – now
- Tech: Kotlin, Jetpack Compose, AccessibilityService, Hilt, WorkManager
- Highlights here: Per-app protection levels (Pause, Budget, Hard block) and "allow one, block the scroll" for reels people send you. · Detection rules are versioned data, tested against real screen layouts. · On-device only. Early debug builds already recognise the YouTube Shorts player.

#### Odigo

An advertising robot with two mirrored displays and central control, with its app built in Flutter on ROS SDK, platform channels and Socket.IO.

- Role: Developer
- Kind: work
- Demo status: private
- Platforms: android
- Tech: Flutter, ROS SDK, Socket.IO
- Highlights here: Dual mirrored displays, one control · Flutter wired to ROS SDK · Shown at GITEX 2024

#### Dasher

A delivery robot with nine integrated display panels. I built the advertisement panel, with dynamic content scheduling and remote file transfer to the robot.

- Role: Core developer; built the advertisement panel
- Kind: work
- Demo status: private
- Platforms: android
- Tech: Flutter, Kotlin, ROS SDK
- Highlights here: Nine-panel delivery robot · Built the advertisement panel · Remote content scheduling

- Decision: How does new ad content reach a robot in the field? → Remote file transfer with a schedule

#### SyncIT

A cross-platform Flutter platform for Sensit’s gas-detection instruments that consolidates several legacy apps into one product, in two tiers: Lite for offline field use and Plus with cloud sync, reporting and integrations.

- Role: Primary developer, owning product decisions with no dedicated product role
- Kind: work
- Demo status: private
- Platforms: android, ios, windows
- Period: Oct 2025 – now
- Tech: Flutter, Dart, Melos, BLE, ObjectBox
- Highlights here: Proof of concept to production MVP · Free and paid tiers on one codebase · ~99% less manual settings effort

- Journey: Connect → Download → Review → Report → Configure
- Decision: Keep the legacy apps or consolidate? → One cross-platform product
- Decision: How do field users and enterprise customers get what they need? → Two tiers on one codebase
- Decision: How are instrument settings changed in production? → An automated BLE settings tool
- Before/after: Before vs After

#### SpeakUp

An offline-first Flutter app for practising spoken English in timed card-draw sessions. No account and no internet needed.

- Role: Sole developer
- Kind: personal
- Demo status: repo-only
- Platforms: android, ios
- Tech: Flutter, Dart, BLoC, ObjectBox, Hive, GoRouter
- Highlights here: Offline-first by design · No account, no friction · On-device self-review

- Decision: Does practice need an account or a connection? → Fully offline, no account
- Before/after: Typical language app vs SpeakUp

#### QuickServe

A two-sided home-services marketplace: a Flutter app where customers book and pay for a service, and a Spring Boot backend that dispatches each order to service partners.

- Role: Designed and built the client and the backend
- Kind: personal
- Demo status: private
- Platforms: android
- Tech: Flutter, Dart, Spring Boot, Java, MySQL, Redis, AWS SQS, Razorpay, Firebase
- Highlights here: Two-sided marketplace, designed from scratch · Customer picks from partners who accept · Server-checked pricing

- Journey: Discover → Book → Pay → Match → Service
- Decision: How does an order find a partner? → Send to a pool; the customer chooses among those who accept
- Decision: Where is the price decided? → On the server

### Teardowns

#### Why lunch orders take six taps too many **[DUMMY]**

About: Tiffinly (a fictional food app) · Nov 2026

> A walk through a lunchtime order, screen by screen, to see where returning users lose time.
> **Where it hurts**
> The app treats every visit as a first visit. Most people order the same three things.
> **What I would change**
> Lead with usual orders, apply the best coupon automatically, and show one arrival time that does not jump.

#### The onboarding that asks for everything **[DUMMY]**

About: Kitebank (a fictional fintech app) · Oct 2026

> Eleven screens before a user sees their balance. Which ones earn their place?
> **What the screens ask**
> Name, phone, OTP, PAN, address, photo, income, goals, notifications, contacts and a referral code.
> **What could wait**
> Goals, contacts and the referral code can move to after the first balance check.

### Proposals

#### Offline-first search for a field-service app **[DUMMY]**

About: Fieldkit (a fictional field-service app) · Sept 2026

> Technicians lose signal in basements, and the app stops finding customers. A proposal for search that works offline.
> **The proposal**
> Keep the last 30 days of jobs and customers on the device, search them locally, and sync when the signal returns.

#### One cart for two kinds of order **[DUMMY]**

About: Basketbay (a fictional grocery app) · Aug 2026

> Quick delivery and scheduled delivery use two separate carts, so people build their order twice.
> **The proposal**
> One cart that splits itself at checkout, with each item tagged by how fast it can arrive.

## Freelance (`/freelance`)

### Who it’s for **[DUMMY]**

- Founders with an idea and no tech team yet
- Startups that need a mobile app in weeks, not quarters
- Small businesses moving off spreadsheets
- Teams with an app nobody wants to touch


### Services

**Build something new**

- **Mobile apps**: Flutter apps for Android, iOS, Windows and macOS, with native Android where a feature needs it.
- **Web apps & dashboards**: Web apps and admin dashboards in Next.js or Angular.
- **Backends & APIs**: REST and real-time APIs in NestJS, Node.js or Spring Boot, on PostgreSQL, MySQL or MongoDB.
- **MVPs & maintenance**: Take an idea to a first release, then keep it updated and running.

**Fix or improve what exists**

- **Vibe-code cleanup**: Turn an app written quickly with AI tools into code a team can maintain.

**Work inside your team**

- **Forward deployed engineer**: Work inside your team, close to your users, shipping what they need.
- **AI-assisted development**: Ship faster with AI-assisted workflows and automation, with the review and ownership still mine.

### Principles **[DUMMY]**

- **You own everything:** The code, the accounts and the designs are yours from the first commit.
- **Working builds, not status reports:** Every week ends with something you can install and try.
- **Fixed scope, honest estimates:** If the scope changes, the price and the date change with it, in writing.
- **Boring tech where it counts:** Proven tools for payments, auth and data; new ideas where they help users.

### Process **[DUMMY]**

1. **Talk** (Week 0): A 30-minute call about what you are building, who it is for and what done looks like.
   - You get: A short written summary of the call; An honest answer on whether I am the right fit
   - Your part: Bring the idea, any sketches, and the one thing that must work on day one.
2. **Plan** (Week 1): I turn the call into a scope: screens, data, integrations, and what we leave for later.
   - You get: A fixed scope and price; A clickable flow of the main screens; A week-by-week plan
   - Your part: Review the plan and say no to anything that is not essential.
3. **Build** (Weeks 2 to 8): Short cycles with a working build every week, on your phone, not in a slide deck.
   - You get: A weekly demo build; A shared board you can read at any time; Code in your repository
   - Your part: Use the weekly build and tell me what feels wrong.
4. **Launch** (Release week): Store listings, release builds, crash reporting and analytics, then the release itself.
   - You get: Play Store and App Store releases; A handover call and written notes
   - Your part: Own the store accounts and the final go-ahead.
5. **Support** (After launch): Thirty days of fixes included, then an optional monthly plan for updates and new features.
   - You get: Bug fixes for 30 days; A monthly plan if you want one
   - Your part: Report issues with a screenshot and the phone model.

### Work

#### Clinic booking app **[DUMMY]**

A Flutter app for a chain of clinics: book a slot, pay ahead and get a reminder, with a small admin for the front desk.

- Role: Designed and built the app and the admin
- Kind: freelance
- Demo status: private
- Platforms: android, ios
- Period: Mar 2026 – May 2026
- Tech: Next.js, Firebase, Razorpay, Dart, Flutter
- Highlights here: Booking in three taps · UPI payment before the visit · Reminders the day before
- Metrics: Missed appointments: -40% · Time to first release: 7 weeks

#### Stock dashboard for a distributor **[DUMMY]**

A web dashboard and a warehouse scanner app that replaced three spreadsheets for a regional distributor.

- Role: Built the dashboard, the API and the scanner app
- Kind: freelance
- Demo status: private
- Platforms: android, web
- Period: Nov 2025 – Jan 2026
- Tech: MySQL, Java, Spring Boot, Dart, Flutter
- Highlights here: Barcode scanning on cheap Android phones · Live stock across two warehouses · One source of truth
- Metrics: Stock counts: Daily, not monthly

### Kind words (testimonials)

- “The weekly builds meant we never had a surprise. We knew exactly where the app was every Friday.” — Client name, Founder, Placeholder Co. **[DUMMY]**
- “He found the problem in our old app in the first week and fixed it before we had finished explaining it.” — Client name, Operations lead, Placeholder Co. **[DUMMY]**
- “Clear scope, a fixed price, and a release on the date he gave us.” — Client name, Product manager, Placeholder Co. **[DUMMY]**

### FAQ **[DUMMY]**

- **How much does an app cost?** Most first versions land between a small MVP and a full product. The plan in week 1 gives you a fixed price before any build starts.
- **How long does it take?** A focused first version usually takes six to eight weeks from the plan to the store.
- **Will you sign an NDA?** Yes, before the first call if you like.
- **Can you work on an existing app?** Yes. I start with a short audit so we both know what we are dealing with.
- **What happens after launch?** Thirty days of fixes are included. After that there is an optional monthly plan.

- Hero *(in code)*: "From a sketch on a napkin to an app people use."; contact: "Send me the napkin sketch."

## Full-stack (`/fullstack`)

- Headline *(in code)*: "Uvesh Menpur, building systems end to end."
- Demo admin: https://mosaic-demo-admin.vercel.app

#### Mosaic: this portfolio platform

One monorepo for a personal site with several profiles, a brand site, a headless admin, a public demo admin and a contact service.

- Role: Sole developer
- Kind: open-source
- Demo status: live
- Platforms: web
- Period: Oct 2026 – now
- Tech: Next.js, Payload, PostgreSQL, Cloudflare Workers, TypeScript, GitHub Actions

- Architecture: Local admin, Neon Postgres, Export & build, GitHub Pages, Visitor, Contact Worker, Resend

#### Atomic Dev Tools

44 developer utilities in one fast web app, from JSON and JWT tools to cron and timezone helpers. 43 of them run entirely in the browser.

- Role: Sole developer
- Kind: personal
- Demo status: private
- Platforms: web
- Tech: Next.js, TypeScript, Turborepo, pnpm
- Highlights here: 44 tools, 43 fully client-side · Per-route code splitting for heavy dependencies · A generator that scaffolds each new tool

#### QuickServe

A two-sided home-services marketplace: a Flutter app where customers book and pay for a service, and a Spring Boot backend that dispatches each order to service partners.

- Role: Designed and built the client and the backend
- Kind: personal
- Demo status: private
- Platforms: android
- Tech: Flutter, Dart, Spring Boot, Java, MySQL, Redis, AWS SQS, Razorpay, Firebase
- Highlights here: Clean, hexagonal Spring Boot backend with ports and adapters · Queue-based dispatch on an explicit order state machine · Payments HMAC-verified on both the callback and the webhook

- Architecture: Customer app, Spring Boot API, MySQL, Catalogue cache, Order dispatch, Razorpay, Firebase

## Brand & Marketing (`/brand/`, noindex)

- Brand name: Menpur Studio (working name)
- Headline *(in code)*: "Brands are promises, kept in public."

### Essays

#### Why an engineer cares about brand

Oct 2026

> I build apps for a living. Every app is a promise about how something will feel: fast, calm, trustworthy, fun. The brand makes that promise; the product keeps it.
> When the two drift apart, people notice. A brand that says “effortless” on top of a sign-up form with nine fields is a brand people stop believing.
> That’s why I care about both. The best work happens when the people writing the promise and the people building it are in the same room.

#### Starting with ideas

Nov 2026

> Most brands start with a logo and a price list. This one starts with ideas: essays, breakdowns of brands I admire, campaign concepts and notes on what I read.
> For the first year there’s no newsletter, no accounts and nothing for sale. Just the work, in public, so anyone can see how I think about brands before I ever ask them for anything.
> If it turns into a studio one day, this is where it started.

### Brand analyses

#### How a chai chain made waiting part of the brand **[DUMMY]**

Nov 2026 · about Kettle & Co. (a fictional brand) · series: Brands that turned a weakness into a ritual

> Every outlet is slow on purpose. The brand turned the wait into the thing people talk about.
> **The tension**
> People want fast tea, and they also want a reason to stop.
> **The move**
> A visible kettle, a name called out, and a cup that arrives with a small ceremony.

#### The bike brand that sold the ride, not the bike **[DUMMY]**

Nov 2026 · about Northloop (a fictional brand) · series: Brands that turned a weakness into a ritual

> Its bikes were heavier and pricier than the competition, so it stopped talking about bikes.
> **The move**
> Weekend group rides, a route library and a community that made the weight a badge.

### Campaign concepts

#### Say it out loud: a campaign for SpeakUp

Oct 2026

> SpeakUp is my offline app for practising spoken English. This is a concept for how I’d launch it.
> **The insight**
> People don’t fail to speak a language because they lack words. They fail because they never practise out loud, and most apps let you avoid it.
> **The idea**
> Say it out loud. Short films of people practising in the places they actually have a spare minute: a bus stop, a queue, a lift. No signal needed, no account, just a card, a timer and your own voice.

### Book notes

#### Notes on a classic book about positioning **[DUMMY]**

Oct 2026

> Dummy notes. Replace with your own notes on a book you have read.
> **Three ideas worth keeping**
> Own one word. Compete where the leader cannot follow. Say what you are not.

### Research notes

#### What makes an app name easy to say **[DUMMY]**

Sept 2026

> A small, informal look at fifty app names and how easily people could say them after one hearing.
> **What stood out**
> Two syllables, a hard first consonant, and no invented spelling.

### Videos

(none)

## Education (resume)

- B.Tech, Information Technology, SAL College of Engineering (Jan 2020 – Jan 2023)
