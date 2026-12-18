# Content reference

Everything on the site, page by page and in full. Generated on 2026-12-15 from the preview snapshot by `guide/preview/content-reference.mjs`; regenerate with `bash guide/preview/preview.sh`.

| Mark | Meaning |
|---|---|
| (none) | Real content, in the admin |
| **[DUMMY]** | Placeholder from a file in `guide/content/`; shows only in the local preview |
| **[NOT IN ADMIN YET]** | Your own words in a file in `guide/content/`, still to be entered in the admin |

On real documents, a mark after a field means a file overrides just that field. Text written into the page code, not the admin, is marked *(in code)*. To add or replace content, copy a template from `guide/templates/` into `guide/content/`.

Totals: 25 dummy documents, 0 not in the admin yet, 12 real documents with dummy or new fields.

## You (shared by every page)

- **Name:** Uvesh Menpur
- **Headline 1:** Software engineer · Flutter and native Android, plus full-stack (the role line)
- **Headline 2:** Based in Ahmedabad · open to Bengaluru, Hyderabad, Pune, Mumbai and remote (the availability line)
- **Location:** Ahmedabad, India
- **Contact links:** Email (mailto:uveshmenpur.03@gmail.com) · LinkedIn (https://www.linkedin.com/in/muhammaduvesh/) · GitHub (https://github.com/uveshm003)

**About**

> I’m a software engineer with about three years of experience, mostly in Flutter across mobile and desktop, with native Android and backend work alongside it.
>
> I think about the product as well as the code, and I’d rather bring a solution than a problem. I like exploring new tools and doing R&D, I take ownership of what I ship, and I work well in a team.
>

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

## Flutter (`/flutter`, `/flutter/lab`, `/flutter/<slug>`)

### Selected work (each opens a case study)

#### SyncIT

A cross-platform Flutter platform for Sensit’s gas-detection instruments that consolidates several legacy apps into one product, in two tiers: Lite for offline field use and Plus with cloud sync, reporting and integrations.

- **Slug:** `syncit`
- **Kind:** work
- **Employer:** Halma India PLC
- **Role:** Primary developer, owning product decisions with no dedicated product role
- **Team:** Me, with the firmware team, a QA engineer and a product owner on the customer side **[DUMMY]**
- **Period:** Oct 2025 – now
- **Platforms:** android, ios, windows
- **Tech:** Flutter, Dart, Melos, BLE, ObjectBox
- **Demo status:** private
- **Also on:** product
- **Metrics:** **[DUMMY]**
  - Manual settings effort: About 99% less
  - Local queries: 30-35% faster
  - Legacy apps replaced: 5
  - Platforms from one codebase: Android, iOS, Windows

**Journey**

| Stage | They | It hurts | The fix |
|---|---|---|---|
| Connect | Pairs the instrument over BLE, Wi-Fi/LAN or serial | A different app per instrument family | One app for every supported instrument |
| Download | Pulls the instrument’s logs | Slow on large logs | Reworked schema and queries, about 30-35% faster |
| Review | Reads readings and events as charts |  | Clearer navigation and data visualization |
| Report | Exports or schedules a report |  | Multi-format export; scheduled reports on Windows |
| Configure | Changes instrument settings | 50+ settings changed by hand in production | Applied automatically over BLE |

**Decisions**

- Keep the legacy apps or consolidate? Options: Maintain each app / One cross-platform product. Chosen: **One cross-platform product**. One product is simpler for customers and gives one roadmap instead of several.
- How do field users and enterprise customers get what they need? Options: One app with everything / Two tiers on one codebase / Separate apps. Chosen: **Two tiers on one codebase**. Lite stays offline and free for the field; Plus carries the paid cloud features. One codebase keeps both in step.
- How are instrument settings changed in production? Options: By hand, menu by menu / An automated BLE settings tool. Chosen: **An automated BLE settings tool**. It cut manual production effort by roughly 99% and freed the internal and support teams.

**Before and after**

- Before: Several legacy apps · Settings changed by hand · One offering for everyone
- After: One app on Android, iOS and Windows · 50+ settings applied over BLE · Free Lite and paid Plus tiers

**Write-up** **[DUMMY]**

> **The problem**
>
> Sensit’s gas-detection instruments were served by several separate legacy apps. Each instrument family had its own app, with its own way of connecting, downloading logs and exporting reports. Field technicians switched between apps during a single site visit, and support had to know which app went with which instrument.
>
> Changing an instrument’s settings in production was the slowest part. More than fifty configuration options were set by hand, one menu at a time, for every unit that left the line. It was slow, and a single missed option meant a unit came back.
>
> **My role**
>
> I was the primary developer, and with no dedicated product role on the team I also owned the product decisions: what goes in the first release, how the tiers split, and what we leave for later. I worked closely with the firmware team on the BLE protocol and with QA on release testing.
>
> **What I built**
>
> - **One app for every supported instrument.** A Flutter platform in a Melos monorepo, shipping to Android, iOS and Windows from one codebase.
> - **Two tiers on one codebase.** SyncIT Lite for offline field use, and SyncIT Plus with cloud sync, advanced reporting and integrations, built on a shared core package and a shared log-parsing SDK.
> - **A device-communication layer** for BLE, Wi-Fi/LAN and serial: log download, parsing, visualisation, over-the-air firmware updates and multi-format export.
> - **An offline-first ObjectBox store** with two-way cloud sync and reconciliation when the connection comes back.
> - **Real-time charts, Gantt timelines and multi-template reports**, with scheduled reports on Windows.
> - **An automated BLE settings-update system** that applies 50+ configuration options without anyone touching a menu.
>
> **Key decisions**
>
> **Consolidate rather than maintain.** Keeping five apps alive meant five release trains and five sets of bugs. One cross-platform product is simpler for customers and gives the company one roadmap.
>
> **Tier by need, not by feature count.** Field users need something that works with no signal; enterprise customers need sync and reporting. Two tiers on one codebase serve both without forking the product.
>
> **Automate the riskiest manual step first.** The settings tool was built before the nicer reporting features, because it removed the most expensive mistakes.
>
> **Technical notes**
>
> Large logs made the original database the bottleneck. Reworking the local schema and the query patterns made the app about 30-35% faster on the screens people use most. The release pipeline runs end to end across all three platforms through Azure DevOps, with AI-assisted automation added to speed up repetitive steps.
>
> **What changed**
>
> One app instead of five, a clear free and paid split, and roughly 99% less manual effort when instruments are configured in production. Support no longer asks which app a customer is using.
>
> **What I would do next**
>
> Move report templates to the server so new layouts ship without an app release, and add a guided first-connection flow for customers who have never paired an instrument.
>

#### Anchor

Tap your phone on an NFC sticker or a printed QR code to start a focus mode that blocks the apps you choose; to end it, walk back and tap the anchor again. Runs entirely on the device, with no INTERNET permission.

- **Slug:** `anchor`
- **Kind:** personal
- **Role:** Sole developer and product owner
- **Team:** Solo project **[DUMMY]**
- **Period:** Nov 2026 – now
- **Platforms:** android
- **Tech:** Kotlin, Jetpack Compose, Hilt, Room, WorkManager, NFC
- **Demo status:** repo-only
- **Links:** repo: https://github.com/uveshm003/anchor-android
- **Also on:** product
- **Highlights here:**
  - Owned it from a written product brief and a public roadmap to two pre-releases (v0.1.0 and v0.2.0): modes, app blocking, NFC and QR anchors, lost-anchor recovery and emergency unlocks.
  - 27 Gradle modules on shared convention plugins, with Hilt, Room, DataStore and WorkManager.
  - Roborazzi screenshot tests, Kover coverage, and a build check that fails CI if any dependency adds the INTERNET permission. Big calls are written down as architecture decision records.
- **Metrics:**
  - Latest release: v0.2.0 pre-release
  - Gradle modules: 27

**Journey** **[DUMMY]**

| Stage | They | It hurts | The fix |
|---|---|---|---|
| Decide | Wants an hour without distractions | Willpower runs out in minutes | Pick a mode with the apps to block |
| Start | Taps the phone on an NFC sticker or a QR code | Timers are easy to cancel | The anchor starts the mode |
| Focus | Opens a blocked app out of habit | Blockers are one tap from off | A blocking screen that only the anchor clears |
| Finish | Walks back to the anchor and taps again |  | Ending takes a few steps, on purpose |
| Recover | Loses the sticker, or needs the phone urgently | Locked out with no way back | Lost-anchor recovery and emergency unlocks |

**Decisions** **[DUMMY]**

- How hard should it be to end a focus mode? Options: A button in the app / A physical anchor somewhere else. Chosen: **A physical anchor somewhere else**. The walk to the anchor is the friction that makes the mode stick.
- Does the app need the internet? Options: Cloud sync and accounts / Everything on the device. Chosen: **Everything on the device**. A focus tool has no reason to send anything anywhere. CI fails if a dependency adds the INTERNET permission.

**Before and after** **[DUMMY]**

- Typical app blocker: Turned off in one tap · Needs an account · Sends usage data
- Anchor: Ends only at the anchor · No account · No INTERNET permission

**Write-up** **[DUMMY]**

> **The idea**
>
> Most app blockers fail for the same reason: turning them off is as easy as turning them on. Anchor moves the off switch somewhere physical. You tap your phone on an NFC sticker or a printed QR code to start a focus mode, and to end it you have to walk back and tap the same anchor again.
>
> **My role**
>
> Anchor is mine end to end. I wrote the product brief, published a roadmap, and built and shipped two pre-releases, v0.1.0 and v0.2.0.
>
> **What it does**
>
> - **Modes** that block the apps you choose, started from an anchor.
> - **NFC and QR anchors**, so a sticker on the fridge or a printed code on the desk works the same way.
> - **Lost-anchor recovery** for when the sticker goes missing, and **emergency unlocks** for when you really need the phone.
> - **On-device only.** No account, no analytics, no INTERNET permission at all.
>
> **How it is built**
>
> Anchor is native Android in Kotlin and Jetpack Compose, split into 27 Gradle modules on shared convention plugins. Hilt wires it together, Room and DataStore hold modes and settings, and WorkManager handles scheduled work.
>
> Testing is part of the build, not an afterthought: Roborazzi screenshot tests, Kover coverage, and a build check that fails CI if any dependency adds the INTERNET permission. Big calls are written down as architecture decision records, so the reasons survive the code.
>
> **Key decisions**
>
> **Friction is the feature.** Every design choice protects the walk to the anchor. The emergency unlock exists, but it is slow and deliberate.
>
> **Privacy enforced by the build.** A promise in a README is easy to break by accident with one new library. A failing CI check is not.
>
> **Where it is**
>
> Two pre-releases are out on GitHub. Next: scheduled modes, a home-screen widget, and a Play Store release.
>

#### QuickServe

A two-sided home-services marketplace: a Flutter app where customers book and pay for a service, and a Spring Boot backend that dispatches each order to service partners.

- **Slug:** `quickserve`
- **Kind:** personal
- **Role:** Designed and built the client and the backend
- **Team:** Solo project **[DUMMY]**
- **Period:** Jan 2025 – May 2025 **[DUMMY]**
- **Platforms:** android
- **Tech:** Flutter, Dart, Spring Boot, Java, MySQL, Redis, AWS SQS, Razorpay, Firebase
- **Demo status:** private
- **Also on:** fullstack, product
- **Highlights here:**
  - 14 screens on one design system
  - Five-tab shell that keeps each tab’s state and scroll
  - OTP login and Razorpay checkout
- **Metrics:** **[DUMMY]**
  - Screens on one design system: 14
  - Payment checks: Callback and webhook, HMAC

**Journey** **[DUMMY]**

| Stage | They | It hurts | The fix |
|---|---|---|---|
| Discover | Browses verified services | Calling around or classifieds listings | A catalogue of verified services |
| Book | Picks a service and a slot | Unclear pricing | The price is checked on the server |
| Pay | Pays online or cash on delivery |  | Razorpay, verified on the callback and the webhook |
| Match | Chooses from partners who accepted | One unverified provider | The order goes to a pool; the customer picks |
| Service | Tracks the job to completion | No accountability once someone turns up | Every order moves through explicit states |

**Decisions** **[DUMMY]**

- How does an order find a partner? Options: Assign one automatically / Send to a pool; the customer chooses among those who accept. Chosen: **Send to a pool; the customer chooses among those who accept**. Partners keep the choice to decline, and the customer still picks who comes.
- Where is the price decided? Options: In the app / On the server. Chosen: **On the server**. The client can’t be trusted with what it charges.

**Before and after** **[DUMMY]**

- Calling around: No guaranteed availability · Price agreed at the door · No record once someone turns up
- QuickServe: Partners accept or decline · Price checked on the server · Every order moves through clear states

**Write-up** **[DUMMY]**

> **The problem**
>
> Booking a cleaning, repair or appliance service usually means calling around or using a classifieds listing, with no guaranteed availability, no clear pricing and no accountability once someone turns up.
>
> QuickServe models the alternative end to end: the customer picks a service with a price checked on the server, books a slot, pays online or cash on delivery, and the order goes to a pool of partners who can accept or decline. The customer then chooses among the partners who accepted.
>
> **The approach**
>
> **The customer app** is Flutter: browse verified services, book a slot, pay in-app and track the job live. It runs on a reusable 14-screen design system, a five-tab shell that keeps each tab’s state and scroll, OTP login and Razorpay checkout.
>
> **The backend** is Spring Boot on Java 21 with clean, hexagonal architecture: a framework-free domain, and ports and adapters for MySQL, Redis, Razorpay and Firebase.
>
> **Dispatch** is an asynchronous, queue-based state machine on AWS SQS, with payment status tracked independently, so a slow payment never blocks a booking and a failed dispatch never loses a payment.
>
> **Payments** are verified twice: the client callback and the webhook are both checked with HMAC, and sessions use JWT access and refresh tokens.
>
> One fix worth keeping: newer releases of the Razorpay Flutter plugin broke the Android manifest merge and older ones used a removed API, so the plugin and its native checkout are pinned to a known-good pair, with the reason written down in the repo.
>
> **Key decisions**
>
> **Let the customer choose.** Sending an order to a pool and letting the customer pick among partners who accept builds trust in both directions.
>
> **The server decides the price.** The app shows prices, but only the server sets them, so a modified client can’t change what a customer pays.
>
> **Where it is**
>
> A side project. The backend has been deployed, but there are no real users yet.
>

#### SpeakUp

An offline-first Flutter app for practising spoken English in timed card-draw sessions. No account and no internet needed.

- **Slug:** `speakup`
- **Kind:** personal
- **Role:** Sole developer
- **Team:** Solo project **[DUMMY]**
- **Period:** Apr 2025 – now **[DUMMY]**
- **Platforms:** android, ios
- **Tech:** Flutter, Dart, BLoC, ObjectBox, Hive, GoRouter
- **Demo status:** repo-only
- **Links:** repo: https://github.com/uveshm003/speakup
- **Also on:** product
- **Highlights here:**
  - Works fully offline, with no account
  - 11 features on a layered architecture
  - ObjectBox and Hive, chosen per access pattern
- **Metrics:** **[DUMMY]**
  - Practice cards: 242
  - Features: 11
  - Account or internet needed: None

**Journey** **[DUMMY]**

| Stage | They | It hurts | The fix |
|---|---|---|---|
| Open | Opens the app for a quick practice | Login screens and loading spinners | Straight into a session, offline |
| Draw | Draws a card with a prompt | Blank-page panic | A clear prompt and a visible timer |
| Speak | Talks for the time limit | No way to hear yourself | Record on the device |
| Review | Plays it back |  | Self-review, kept on the phone |

**Decisions** **[DUMMY]**

- Does practice need an account or a connection? Options: Account and sync / Fully offline, no account. Chosen: **Fully offline, no account**. A drill should start in a second, anywhere, with nothing in the way.

**Before and after** **[DUMMY]**

- Typical language app: Needs a connection · Account before the first lesson · Often a subscription
- SpeakUp: Works fully offline · No account · Record and play back on the device

**Write-up** **[DUMMY]**

> **The problem**
>
> Speaking practice works best as short, repeatable drills: a prompt, a time limit and a way to listen back. Most language apps need a connection, an account or a subscription before you can start.
>
> SpeakUp works entirely offline, so a session is never held up by a connection, a login or a server.
>
> **The approach**
>
> - **Timed card-draw sessions.** Draw a prompt, speak until the timer ends, then listen back.
> - **Fully offline, no account.** Open the app and practise.
> - **On-device recording and self-review.** Nothing is uploaded.
>
> **How it is built**
>
> Flutter for Android and iOS on a feature-based architecture across 11 features, with BLoC for state and GoRouter for navigation. Storage is chosen per access pattern: ObjectBox for the 242-card deck and session history, Hive for light settings.
>
> **Key decision**
>
> **No account, no friction.** Every screen between opening the app and speaking is a reason to skip practice. Removing the account removed the biggest one.
>
> **Where it is**
>
> In active development; not in the stores yet. Next: streaks that don’t punish missed days, and a set of cards for job interviews.
>

#### Unreel

Blocks Instagram Reels and YouTube Shorts while DMs, search and normal videos keep working. An AccessibilityService recognises only the short-form feed and steps in there.

- **Slug:** `unreel`
- **Kind:** personal
- **Role:** Sole developer and product owner
- **Team:** Solo project **[DUMMY]**
- **Period:** Nov 2026 – now
- **Platforms:** android
- **Tech:** Kotlin, Jetpack Compose, AccessibilityService, Hilt, WorkManager
- **Demo status:** repo-only
- **Links:** repo: https://github.com/uveshm003/unreel-android
- **Also on:** product
- **Highlights here:**
  - Per-app protection levels (Pause, Budget, Hard block) and "allow one, block the scroll" for reels people send you.
  - Detection rules are versioned data, tested against real screen layouts.
  - On-device only. Early debug builds already recognise the YouTube Shorts player.
- **Metrics:** **[DUMMY]**
  - Protection levels: Pause, Budget, Hard block
  - Data leaving the phone: None

**Journey** **[DUMMY]**

| Stage | They | It hurts | The fix |
|---|---|---|---|
| Open | Opens Instagram to reply to a message | The feed pulls them into Reels | DMs and search keep working |
| Receive | Gets a reel from a friend | One reel turns into twenty | Allow one, block the scroll |
| Drift | Swipes to the next short video |  | Unreel steps in on the short-form feed only |
| Choose | Sets a level per app | All-or-nothing blockers get uninstalled | Pause, Budget or Hard block |

**Decisions** **[DUMMY]**

- Block the whole app, or only the feed? Options: Block Instagram and YouTube entirely / Block only the short-form feed. Chosen: **Block only the short-form feed**. People need DMs, search and normal videos. Blocking everything gets the blocker uninstalled.
- Where do detection rules live? Options: Hard-coded in the app / Versioned data tested against real layouts. Chosen: **Versioned data tested against real layouts**. The apps change their screens often. Rules as data can be updated and tested without rewriting code.

**Before and after** **[DUMMY]**

- App timers: Block the whole app · Easy to ignore · Same limit for every app
- Unreel: Blocks only Reels and Shorts · Allow one reel someone sent · A level per app

**Write-up** **[DUMMY]**

> **The idea**
>
> Instagram and YouTube are useful. Their short-form feeds are where the time goes. Unreel blocks Instagram Reels and YouTube Shorts while DMs, search and normal videos keep working.
>
> **My role**
>
> A solo product: brief, design, build and testing.
>
> **What it does**
>
> - **Recognises the short-form feed** with an AccessibilityService and steps in only there.
> - **Per-app protection levels:** Pause adds a moment of friction, Budget allows a daily amount, Hard block stops the feed.
> - **Allow one, block the scroll:** open the reel a friend sent you, without falling into the feed after it.
> - **On-device only.** Nothing about what you watch leaves the phone.
>
> **How it is built**
>
> Native Android in Kotlin and Jetpack Compose, with Hilt and WorkManager. The hard part is detection. Each app’s layout changes often, so detection rules are versioned data rather than code, and they are tested against captured screen layouts from real versions of each app.
>
> **Key decisions**
>
> **Narrow beats total.** A blocker that breaks messaging gets uninstalled in a day. Targeting only the feed keeps the useful parts of each app working.
>
> **Rules as data.** When a layout changes, the fix is a new rule version and a new test fixture, not a new architecture.
>
> **Where it is**
>
> In development. Early debug builds already recognise the YouTube Shorts player. Next: Instagram Reels detection, the Budget level, and a first public build.
>

#### Odigo

An advertising robot with two mirrored displays and central control, with its app built in Flutter on ROS SDK, platform channels and Socket.IO.

- **Slug:** `odigo`
- **Kind:** work
- **Employer:** Kody Technolabs
- **Role:** Developer
- **Team:** A team at Kody Technolabs, with hardware, ROS and app engineers **[DUMMY]**
- **Period:** Mar 2024 – Dec 2024 **[DUMMY]**
- **Platforms:** android
- **Tech:** Flutter, ROS SDK, Socket.IO
- **Demo status:** private
- **Also on:** product
- **Metrics:** **[DUMMY]**
  - Displays, one control: 2
  - Shown at: GITEX 2024

**Journey** **[DUMMY]**

| Stage | They | It hurts | The fix |
|---|---|---|---|
| Set up | Operator powers on the robot in a mall | Two screens to configure separately | One control for both mirrored displays |
| Run | The robot moves through the venue showing ads | Content and motion drift out of sync | The app listens to ROS events over Socket.IO |
| Update | Operator changes the campaign | Someone has to visit the robot | Content pushed from central control |

**Decisions** **[DUMMY]**

- How does a Flutter app talk to the robot? Options: Rewrite the UI natively / Flutter with platform channels to the ROS SDK. Chosen: **Flutter with platform channels to the ROS SDK**. Flutter kept the UI fast to build and change; platform channels reached the hardware where it mattered.

**Write-up** **[DUMMY]**

> **The product**
>
> Odigo is an advertising robot with two mirrored displays and central control, built at Kody Technolabs for a client.
>
> **What I did**
>
> I built the robot’s Flutter app and wired it to the hardware through ROS SDK, platform channels and Socket.IO.
>
> **The challenge**
>
> A robot is not a phone. The app runs for hours, on hardware that moves, and has to stay in step with what the robot is doing. Two displays had to show the same content at the same moment, and an operator needed one place to control both.
>
> **How it works**
>
> - The Flutter app renders the ad content and mirrors it across both displays.
> - Platform channels connect Flutter to the ROS SDK on the device, so the UI can react to the robot’s state.
> - Socket.IO carries commands and events between the robot and central control, so campaigns change without anyone touching the robot.
>
> **Where it went**
>
> The company showed Odigo at GITEX 2024 and deployed it at LuLu Mall, DLF Mall and Jio World Drive.
>
> **What I learned**
>
> Long-running apps on custom hardware fail in ways phones never do: memory that creeps up over a day, sockets that drop when the robot changes floors. Building for recovery mattered more than building for speed.
>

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

### Writing (the latest three personal posts of any profile; not linked yet)

#### Shipping one Flutter codebase to Android, iOS and Windows **[DUMMY]**

`dummy-one-codebase` · Nov 2026 · tags: flutter, desktop, architecture

**Text**

> One codebase for three platforms sounds like a third of the work. It isn’t, but it is far less than three apps.
>
> **What stays shared**
>
> Domain logic, state, the data layer, and about 90% of the UI. A Melos monorepo with a core package, a device SDK and one app per tier keeps the boundaries honest.
>
> **What doesn’t**
>
> - **Input.** Windows users expect keyboard shortcuts, right-click menus and hover states.
> - **Files.** Exports go to a save dialog on Windows and a share sheet on phones.
> - **Bluetooth.** Each platform has its own quirks, so the BLE layer sits behind one interface with a platform implementation underneath.
>
> **What I would tell a team starting now**
>
> Decide early which screens are "the same everywhere" and which are "adapted per platform", and write it down. Most of the pain comes from screens that were meant to be shared and quietly weren’t.
>

#### BLE in Flutter without losing your mind **[DUMMY]**

`dummy-ble-flutter` · Nov 2026 · tags: flutter, ble, hardware

**Text**

> Bluetooth Low Energy is where Flutter apps meet the real world, and the real world disconnects.
>
> **Three rules that saved me**
>
> 1. **Treat every connection as temporary.** Reconnect on your own, resume where you were, and never assume the device is still there.
> 2. **Queue every write.** BLE devices handle one thing at a time. A queue with timeouts beats a dozen parallel writes that fail in random order.
> 3. **Log the bytes.** When a field device misbehaves, a log of raw packets is the only thing that tells you whether the app or the firmware is wrong.
>
> **Working with firmware**
>
> Agree on the protocol in writing, version it, and test against a recorded session before the hardware is on your desk. Half of BLE bugs are two teams reading the same spec differently.
>

#### What 30% faster local queries took **[DUMMY]**

`dummy-faster-queries` · Nov 2026 · tags: flutter, performance, objectbox

**Text**

> The slow screen was not the chart. It was the query behind it.
>
> **Finding it**
>
> Profiling showed most of the time spent loading a full log into memory to filter it in Dart. The database could have done the filtering; it was never asked to.
>
> **Fixing it**
>
> - Indexes on the fields every screen filters by.
> - Queries that return only what the screen shows, not whole objects.
> - Paging for long logs, so the first screen appears before the rest loads.
>
> **The result**
>
> About 30-35% faster on the screens people use most, with no change to the UI. The lesson: measure before you rewrite the widget.
>

### Lab (`/flutter/lab`)

- Demo lab: four Flutter web demos *(in code: `demos/flutter`)*: Animation lab, Device dashboard, State visualiser, Hot reload.
- Playground: Flutter’s counter app in the browser *(in code)*.
- Terminal: answers from your name, about, projects, skills, experience and links.

## Product (`/product`, `/product/<kind>/<slug>`)

- Memo header *(in code)*: To "Product teams, and engineering teams that care about product"; Re "How I decide what to build".
- Headline *(in code)*: "Product judgement, with the engineering to ship it."

### Case studies

#### Anchor

Full details under Flutter above.

- **Highlights here:**
  - Owned it from a written product brief and a public roadmap to two pre-releases (v0.1.0 and v0.2.0): modes, app blocking, NFC and QR anchors, lost-anchor recovery and emergency unlocks.
  - 27 Gradle modules on shared convention plugins, with Hilt, Room, DataStore and WorkManager.
  - Roborazzi screenshot tests, Kover coverage, and a build check that fails CI if any dependency adds the INTERNET permission. Big calls are written down as architecture decision records.

#### Unreel

Full details under Flutter above.

- **Highlights here:**
  - Per-app protection levels (Pause, Budget, Hard block) and "allow one, block the scroll" for reels people send you.
  - Detection rules are versioned data, tested against real screen layouts.
  - On-device only. Early debug builds already recognise the YouTube Shorts player.

#### Odigo

Full details under Flutter above.

- **Highlights here:**
  - Dual mirrored displays, one control
  - Flutter wired to ROS SDK
  - Shown at GITEX 2024

#### Dasher

A delivery robot with nine integrated display panels. I built the advertisement panel, with dynamic content scheduling and remote file transfer to the robot.

- **Slug:** `dasher`
- **Kind:** work
- **Employer:** Kody Technolabs
- **Role:** Core developer; built the advertisement panel
- **Team:** Core team at Kody Technolabs; I led the advertisement panel **[DUMMY]**
- **Period:** Oct 2023 – Jun 2024 **[DUMMY]**
- **Platforms:** android
- **Tech:** Flutter, Kotlin, ROS SDK
- **Demo status:** private
- **Highlights here:**
  - Nine-panel delivery robot
  - Built the advertisement panel
  - Remote content scheduling
- **Metrics:** **[DUMMY]**
  - Display panels: 9
  - Ad changes on site: None needed

**Journey** **[DUMMY]**

| Stage | They | It hurts | The fix |
|---|---|---|---|
| Plan | The client plans a campaign for the robot | Content was loaded by hand | A schedule set ahead of time |
| Deliver | New files go to the robot | Someone had to visit the robot | Remote file transfer |
| Show | The panel plays the right ad at the right time |  | Dynamic scheduling on the device |

**Decisions** **[DUMMY]**

- How does new ad content reach a robot in the field? Options: Load it on the device by hand / Remote file transfer with a schedule. Chosen: **Remote file transfer with a schedule**. Content changes without a visit to the robot.

**Before and after** **[DUMMY]**

- Before: Ads loaded by hand · A visit for every change · One fixed playlist
- With the ad panel: Ads scheduled ahead · Files sent remotely · Content changes by time of day

**Write-up** **[DUMMY]**

> **The product**
>
> Dasher is a delivery robot with nine integrated display panels, built at Kody Technolabs for a client.
>
> **What I did**
>
> I was one of the core developers and the primary developer of the advertisement panel: it schedules content dynamically and receives files remotely, so the robot’s ads can change without anyone touching it.
>
> **The challenge**
>
> A delivery robot that also shows ads has two jobs, and the ad panel must never get in the way of the first. Content had to update while the robot was in service, over connections that come and go.
>
> **How it works**
>
> - **Scheduling on the device.** The panel holds a schedule and plays the right content at the right time, even offline.
> - **Remote file transfer.** New ads arrive in the background and switch in only when the transfer is complete and checked.
> - **Built with Flutter and Kotlin** on top of the ROS SDK, so the panel knows what the robot is doing.
>
> **Key decision**
>
> **Push content, don’t visit the robot.** Remote transfer with a schedule meant campaigns could change daily without an engineer on site.
>
> **What I learned**
>
> Treat every transfer as one that might fail halfway. Checking files before switching them in saved the panel from ever showing a half-downloaded ad.
>

#### SyncIT

Full details under Flutter above.

- **Highlights here:**
  - Proof of concept to production MVP
  - Free and paid tiers on one codebase
  - ~99% less manual settings effort

#### SpeakUp

Full details under Flutter above.

- **Highlights here:**
  - Offline-first by design
  - No account, no friction
  - On-device self-review

#### QuickServe

Full details under Flutter above.

- **Highlights here:**
  - Two-sided marketplace, designed from scratch
  - Customer picks from partners who accept
  - Server-checked pricing

#### A pickup shelf for library holds **[DUMMY]**

In this sample case study, a neighbourhood library gives each reserved book a shelf code so readers can find it on their lunch break.

- **Slug:** `dummy-library-holds`
- **Kind:** personal
- **Role:** Product designer and engineer
- **Period:** Aug 2026 – Oct 2026
- **Platforms:** web
- **Tech:** TypeScript, PostgreSQL
- **Demo status:** private
- **Highlights here:**
  - Tested the pickup flow with two readers who had reserved the same title.
  - Moved the ready notice to the moment the librarian shelves the book.

**Journey**

| Stage | They | It hurts | The fix |
|---|---|---|---|
| Reserve | Places a hold on a book. | The catalogue gives no pickup date. | Show the branch and the expected pickup window. |
| Collect | Looks for the book during a lunch break. | Two copies have the same cover. | Match the code in the ready notice to the slip on the reserved copy. |

**Decisions**

- When should a reader get the ready notice? Options: When a copy is returned / When the librarian records the shelf code. Chosen: **When the librarian records the shelf code**. A returned book can spend a whole morning on the sorting trolley.

**Before and after**

- At the counter: Queue to ask about a hold · Wait while staff search the trolley
- At the shelf: Read the shelf code in the notice · Match the code and check out

**Write-up**

> **The missed pickup**
>
> In this fictional branch, a reader gets a ready notice at 9 am. At noon the book is still on the returns trolley. The librarian can see who reserved it, but the reader has already spent most of lunch in the queue.
>
> **Trying the change**
>
> The prototype prints a short code on a slip inside the book. Shelving the book triggers a message with that code and the branch address. A second reader picking up the same title gets a different code.
>
> **What to check in a pilot**
>
> Count visits where a reader with a ready notice leaves without their book. Ask staff to record whether the book was missing, shelved under another code or collected by someone else.
>

### Teardowns

#### Why lunch orders take six taps too many **[DUMMY]**

`dummy-lunch-orders` · Nov 2026 · about Tiffinly (a fictional food app) · tags: food delivery, retention, checkout

**Journey**

| Stage | They | It hurts | The fix |
|---|---|---|---|
| Open | Opens the app at lunch | A splash screen and an offer pop-up first | Go straight to the last restaurant |
| Choose | Scrolls for something familiar | Forty near-identical cards | A row of usual orders at the top |
| Customise | Removes onions, again | The same changes every time | Remember changes per dish |
| Pay | Pays with UPI | Two extra screens to find a coupon | Apply the best coupon on its own |
| Wait | Watches the map | An arrival time that jumps around | One honest arrival time, updated rarely |

**Decisions**

- Where should a returning user land? Options: The full restaurant feed / Their usual orders. Chosen: **Their usual orders**. Most weekday lunch orders repeat. Showing them first saves the scroll and the decision.
- Should users hunt for coupons? Options: A coupon page / Apply the best one automatically. Chosen: **Apply the best one automatically**. The coupon hunt adds two screens and some doubt. Applying the best one keeps the saving and drops the work.
- How often should the arrival time change? Options: Every few seconds / Only when it moves by more than five minutes. Chosen: **Only when it moves by more than five minutes**. A number that jumps feels less trustworthy than one that is slightly less precise.

**Before and after**

- Today: Offer pop-up on open · Same customisations every time · Coupon hunt at checkout · Arrival time that jumps
- Proposed: Usual orders first · Customisations remembered · Best coupon applied · One honest arrival time

**Text**

> A walk through a weekday lunch order, screen by screen, to see where returning users lose time. Tiffinly is fictional; the patterns are common.
>
> **Who this is for**
>
> Office workers who order lunch three or four times a week, mostly from the same two or three places. They are not browsing. They know what they want and want it in under a minute.
>
> **Where it hurts**
>
> **The app treats every visit as a first visit.** It opens with a splash screen and an offer, then a long feed of restaurants sorted by promotion. The user’s usual order is four scrolls down, if it is there at all.
>
> **Customisations are forgotten.** The same dish, the same changes, every single time.
>
> **The coupon is a puzzle.** Checkout suggests there might be a better coupon, which sends people to a coupon page and back, and leaves them unsure they got the best price.
>
> **The arrival time jumps.** It updates every few seconds, so people watch it instead of getting back to work.
>
> **What I would change**
>
> 1. Lead with usual orders for anyone who has ordered more than three times.
> 2. Remember customisations per dish and pre-fill them.
> 3. Apply the best coupon automatically and say so in one line.
> 4. Show one arrival time and change it only when it moves by more than five minutes.
>
> **How I would measure it**
>
> Time from opening the app to a placed order for returning users, the share of orders placed from the usual-orders row, and checkout drop-off. A two-week test on a slice of returning users would show whether the shortcut row cannibalises discovery more than it helps.
>
> **Risks**
>
> Restaurants pay for placement in the feed. Leading with usual orders reduces that inventory, so the proposal needs a business case, not just a UX one.
>

#### The onboarding that asks for everything **[DUMMY]**

`dummy-onboarding` · Oct 2026 · about Kitebank (a fictional fintech app) · tags: onboarding, fintech, activation

**Journey**

| Stage | They | It hurts | The fix |
|---|---|---|---|
| Install | Downloads the app after an ad |  | The ad’s promise shown again on the first screen |
| Sign up | Enters phone and OTP |  | Keep it as it is |
| Verify | Adds PAN, address and a photo | Required before seeing anything | Let them look around first |
| Profile | Answers income and goals questions | Feels like a loan application | Ask later, when it changes something |
| Permissions | Is asked for contacts and notifications | No reason given | Ask at the moment it helps |

**Decisions**

- What must happen before a user sees the app? Options: Full KYC first / Phone and OTP only. Chosen: **Phone and OTP only**. People commit after they see value. Regulation needs KYC before money moves, not before the home screen.
- When should the app ask for contacts? Options: During onboarding / The first time someone splits a bill. Chosen: **The first time someone splits a bill**. A permission with a visible reason gets accepted; one without a reason gets denied and never asked again.

**Before and after**

- Today: Eleven screens before the balance · Contacts asked with no reason · Goals questions up front
- Proposed: Three screens to the home page · Permissions asked in context · Goals asked when useful

**Text**

> Eleven screens before a new user sees their balance. Which ones earn their place? Kitebank is fictional; the pattern is everywhere in Indian fintech.
>
> **What the screens ask**
>
> Name, phone, OTP, PAN, address, a selfie, income, goals, notifications, contacts and a referral code, in that order, before the home screen.
>
> **Where people drop**
>
> The steep drop is at the selfie and at income. Both feel like a loan application to someone who only wanted to try a savings pot. The contacts request, with no explanation, is denied by most people and then can never be asked again.
>
> **What could wait**
>
> - **Before the home screen:** phone and OTP. That is enough to show the app.
> - **Before money moves:** PAN, address and the selfie, which regulation requires.
> - **When it is useful:** goals when someone opens savings, contacts when someone splits a bill, notifications after the first transaction.
>
> **How I would measure it**
>
> Activation rate (first deposit within seven days), drop-off per screen, and the permission acceptance rate for contacts and notifications when asked in context.
>
> **Risks**
>
> Letting people in before KYC means some will never complete it. That is fine if the home screen is designed to make the first deposit the obvious next step.
>

### Proposals

#### Offline-first search for a field-service app **[DUMMY]**

`dummy-offline-search` · Sept 2026 · about Fieldkit (a fictional field-service app) · tags: offline, field service, search

**Journey**

| Stage | They | It hurts | The fix |
|---|---|---|---|
| Arrive | Reaches a basement plant room | The signal drops | Recent jobs are already on the phone |
| Find | Searches for the customer’s equipment | Search spins, then fails | Search runs on the device |
| Work | Logs the fix and takes photos | Notes typed twice later | Saved locally, queued to sync |
| Leave | Walks back to the street |  | Everything syncs on its own |

**Decisions**

- How much data lives on the phone? Options: Everything / The last 30 days of jobs and the technician’s customers. Chosen: **The last 30 days of jobs and the technician’s customers**. Enough to cover almost every visit, small enough to stay fast on mid-range phones.

**Before and after**

- Today: Search needs a signal · Notes written on paper · Retyped at the van
- Proposed: Search works anywhere · Notes saved on the phone · Synced when the signal returns

**Text**

> Technicians lose signal in basements and plant rooms, which is exactly where the equipment is. The app stops finding customers at the moment they are needed. Fieldkit is fictional; the problem is not.
>
> **The proposal**
>
> Keep the last 30 days of jobs, and every customer the technician is assigned to, on the device. Search runs locally, notes and photos are saved locally, and everything syncs in the background when the signal returns, with a visible count of what is still waiting.
>
> **Why now**
>
> Support tickets about "search not working" peak on weekdays between 10 and 4, when most visits happen. They are not search bugs. They are signal problems.
>
> **How it would work**
>
> - A local index of jobs and customers, refreshed every time the app syncs.
> - A queue for writes, with conflicts resolved by the server and shown to the technician only when they matter.
> - A small "waiting to sync" badge, so nobody wonders whether their notes were saved.
>
> **Effort and risk**
>
> About six weeks for a small team. The main risk is sync conflicts when two people edit the same job; most jobs have one technician, so conflicts would be rare and can be shown plainly.
>
> **How I would measure it**
>
> Searches that fail, notes entered after the visit rather than during it, and time on site.
>

#### One cart for two kinds of order **[DUMMY]**

`dummy-one-cart` · Aug 2026 · about Basketbay (a fictional grocery app) · tags: grocery, checkout, quick commerce

**Journey**

| Stage | They | It hurts | The fix |
|---|---|---|---|
| Plan | Builds the weekly shop | Has to decide which cart first | One list for the whole week |
| Add | Adds milk for tonight | Milk is only in the quick cart | One cart, each item tagged by speed |
| Checkout | Pays for both | Two checkouts, two delivery fees | The cart splits itself at checkout |
| Receive | Gets the urgent items now, the rest tomorrow |  | Two deliveries, one order history |

**Decisions**

- Who decides how an order is split? Options: The customer / by choosing a cart / The app / by item availability. Chosen: **The app, by item availability**. Customers think in shopping lists, not fulfilment models. The app knows which items can arrive in ten minutes.

**Before and after**

- Today: Two carts · Order built twice · Two checkouts
- Proposed: One cart · Items tagged by how fast they arrive · One checkout that splits itself

**Text**

> Quick delivery and scheduled delivery use two separate carts, so people build their order twice and pay twice. Basketbay is fictional; the split is common in quick commerce.
>
> **The proposal**
>
> One cart. Each item shows how fast it can arrive. At checkout the cart splits itself into a quick delivery and a scheduled one, with one payment and one order history.
>
> **Why it matters**
>
> The weekly shop is where grocery apps make most of their basket value, and the quick cart is where they win daily habits. Making people choose between them loses part of both.
>
> **How it would work**
>
> - Item cards show a small "10 min" or "tomorrow" tag.
> - Checkout shows two delivery slots with one total.
> - Order history shows one order with two deliveries.
>
> **Effort and risk**
>
> Mostly front-end and checkout work, plus a change to how orders are stored. The risk is confusing people who expect everything in ten minutes; the tags have to be clear before checkout, not after.
>
> **How I would measure it**
>
> Basket size, the share of orders that include both speeds, and checkout completion.
>

## Freelance (`/freelance`, `/freelance/<slug>`)

- Hero *(in code)*: "From a sketch on a napkin to an app people use."; contact: "Send me the napkin sketch."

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
- **Boring tech where it counts:** Proven tools for payments, auth and data; new ideas only where they help your users.

### Process **[DUMMY]**

1. **Talk** (Week 0): A 30-minute call about what you are building, who it is for and what done looks like.
   - You get: A short written summary of the call; An honest answer on whether I am the right fit
   - Your part: Bring the idea, any sketches, and the one thing that must work on day one.
2. **Plan** (Week 1): I turn the call into a scope covering the screens, the data, the integrations and what we leave for later.
   - You get: A fixed scope and price; A clickable flow of the main screens; A week-by-week plan
   - Your part: Review the plan and say no to anything that is not essential.
3. **Build** (Weeks 2 to 8): Short cycles with a working build every week, on your phone, not in a slide deck.
   - You get: A weekly demo build; A shared board you can read at any time; Code in your own repository
   - Your part: Use the weekly build and tell me what feels wrong.
4. **Launch** (Release week): Store listings, release builds, crash reporting and analytics, then the release itself.
   - You get: Play Store and App Store releases; A handover call and written notes
   - Your part: Own the store accounts and give the final go-ahead.
5. **Support** (After launch): Thirty days of fixes included, then an optional monthly plan for updates and new features.
   - You get: Bug fixes for 30 days; A monthly plan if you want one
   - Your part: Report issues with a screenshot and the phone model.

### Work

#### Clinic booking app **[DUMMY]**

A Flutter app for a chain of clinics where patients book a slot, pay ahead and get a reminder, with a small web admin for the front desk.

- **Slug:** `dummy-clinic-booking`
- **Kind:** freelance
- **Role:** Designed and built the app and the admin
- **Team:** Me, with the clinic’s operations lead as product owner
- **Period:** Mar 2026 – May 2026
- **Platforms:** android, ios, web
- **Tech:** Flutter, Dart, Firebase, Razorpay, Next.js
- **Demo status:** private
- **Highlights here:**
  - Booking in three taps
  - UPI payment before the visit
  - Reminders the day before, by push and SMS
- **Metrics:**
  - Missed appointments: Down about 40%
  - Time to first release: 7 weeks
  - Front-desk calls: About half as many

**Write-up**

> **The client**
>
> A chain of four clinics. Patients booked by phone, the front desk kept a paper register, and about one in five people missed their slot. Mornings went on the phone instead of on patients.
>
> **What they needed**
>
> - Patients book and pay without calling.
> - The front desk sees the day at a glance and can move appointments.
> - Fewer no-shows, without anyone ringing patients the night before.
>
> **What I built**
>
> **A patient app in Flutter** for Android and iOS. Pick a clinic, a doctor and a slot, pay with UPI through Razorpay, and get a confirmation. Reminders go out the day before by push and SMS, with a one-tap cancel that frees the slot for someone else.
>
> **A front-desk admin in Next.js.** A day view per doctor, walk-ins added in two taps, and a search that finds a patient by phone number.
>
> **Firebase** for auth, data and notifications, so the clinic has nothing to host.
>
> **How it went**
>
> - **Week 1:** a call with the operations lead and a morning at the front desk, watching how bookings actually happen.
> - **Weeks 2 to 6:** a working build every Friday, installed on the staff’s own phones.
> - **Week 7:** store listings, release builds and a handover session with the front desk.
>
> **What changed**
>
> Missed appointments dropped by about 40% in the first two months, mostly because of the reminders and the one-tap cancel. Front-desk calls roughly halved.
>
> **What I would do next**
>
> Online prescriptions after the visit, and a waiting-room screen that shows who is next.
>

#### Field sales app for an FMCG team **[DUMMY]**

An offline-first Flutter app for a 60-person sales team that visits shops, takes orders and records stock on the shelf, with a manager view that updates every evening.

- **Slug:** `dummy-field-sales`
- **Kind:** freelance
- **Role:** Took over an unfinished app, stabilised it and shipped the rest
- **Team:** Me, with the client’s in-house developer
- **Period:** Jun 2026 – Sept 2026
- **Platforms:** android
- **Tech:** Flutter, Dart, Hive, Firebase
- **Demo status:** private
- **Highlights here:**
  - Rescued an app another agency left half-built
  - Orders taken offline, synced at night
  - Crash-free sessions from about 80% to over 99%
- **Metrics:**
  - Crash-free sessions: From about 80% to over 99%
  - Orders per rep per day: Up from 9 to 14

**Write-up**

> **The client**
>
> A consumer-goods company whose sales reps visit small shops all day. A previous agency had started an app and stopped halfway: it crashed often, lost orders when the signal dropped, and the reps had gone back to paper.
>
> **Where I started**
>
> A one-week audit before writing any code: what works, what crashes, what can be kept. The audit found three causes behind most of the crashes and an order queue that silently dropped entries when the phone went offline.
>
> **What I built**
>
> - **An offline-first order flow.** Orders are saved on the phone with Hive first and synced when there is a signal, with a visible count of what is still waiting.
> - **Shelf checks** with a photo and a quick count, so managers see what is actually in each shop.
> - **A manager view** that updates every evening with orders, visits and shelf photos per rep.
>
> **How it went**
>
> I paired with the client’s in-house developer from the first week, so the app had an owner on their side when I left. We shipped a stable build in three weeks and the remaining features over the next two months.
>
> **What changed**
>
> Crash-free sessions went from about 80% to over 99%, and reps went from nine orders a day to fourteen, mostly because nothing had to be written twice.
>

#### Stock dashboard for a distributor **[DUMMY]**

A web dashboard and a warehouse scanner app that replaced three spreadsheets for a regional distributor.

- **Slug:** `dummy-stock-dashboard`
- **Kind:** freelance
- **Role:** Built the dashboard, the API and the scanner app
- **Team:** Me, with the distributor’s two warehouse leads testing every week
- **Period:** Nov 2025 – Jan 2026
- **Platforms:** android, web
- **Tech:** Flutter, Dart, Spring Boot, Java, MySQL
- **Demo status:** private
- **Highlights here:**
  - Barcode scanning on low-cost Android phones
  - Live stock across two warehouses
  - One source of truth instead of three spreadsheets
- **Metrics:**
  - Stock counts: Daily, not monthly
  - Orders promised but out of stock: Close to none

**Write-up**

> **The client**
>
> A regional distributor of household goods with two warehouses and a sales team on the road. Stock lived in three spreadsheets that never agreed, so sales promised orders for items that were not on the shelf.
>
> **What I built**
>
> **A scanner app in Flutter** for the warehouse, running on the low-cost Android phones the staff already had. Scan in, scan out, scan to count. It works offline in the back of the warehouse and syncs when it reaches Wi-Fi.
>
> **An API in Spring Boot** with MySQL, holding one stock ledger per warehouse. Every movement is a row; the stock level is the sum, so nothing is ever overwritten.
>
> **A web dashboard** for sales and management: live stock per warehouse, items running low, and a history for any product.
>
> **Key decisions**
>
> **A ledger, not a counter.** Storing movements instead of totals made every number explainable, and made the first audit take an hour instead of a week.
>
> **Use the phones they have.** A dedicated scanner would have doubled the budget. A good camera scanner on existing phones did the job.
>
> **What changed**
>
> Stock is counted daily instead of monthly, and sales see what is actually on the shelf before they promise it.
>

### Freelance writing (standalone site)

#### Handing a booking tool to the front desk **[DUMMY]**

`dummy-clinic-handoff` · Sept 2026 · tags: handoff, booking, client-work

**Text**

> This sample handover starts with the first call of a Monday morning. A patient wants to move an appointment, the usual receptionist is away and someone else has to find the booking.
>
> **The rehearsal**
>
> Give the stand-in receptionist a test calendar with two patients who share a surname. Ask them to identify the right appointment, move it to Wednesday and check which confirmation the patient receives. Every time they have to ask the developer a question, write down the step that needs work.
>
> **What the client keeps**
>
> Leave the practice calendar, a one-page guide to schedule changes and a named owner for reminder settings. The next receptionist can repeat the exercise before taking a real call.
>

### Kind words (testimonials)

- “The weekly builds meant we never had a surprise. We knew exactly where the app was every Friday, and so did our doctors.” — Client name, Operations lead, Placeholder Clinics (on Clinic booking app) **[DUMMY]**
- “He found the problem in our old app in the first week and fixed it before we had finished explaining it. Our reps trust the app again.” — Client name, Head of sales, Placeholder Foods (on Field sales app for an FMCG team) **[DUMMY]**
- “Three spreadsheets became one screen. Our first stock audit after launch took an hour instead of a week.” — Client name, Founder, Placeholder Distributors (on Stock dashboard for a distributor) **[DUMMY]**
- “Clear scope, a fixed price, and a release on the date he gave us. That is rarer than it should be.” — Client name, Product manager, Placeholder Co. **[DUMMY]**

### FAQ **[DUMMY]**

- **How much does an app cost?** It depends on the scope. The plan in week 1 gives you a fixed price before any build starts, and you can stop there if it doesn't fit.
- **How long does it take?** A focused first version usually takes six to eight weeks from the plan to the store.
- **Will you sign an NDA?** Yes, before the first call if you like.
- **Can you work on an existing app?** Yes. I start with a short audit so we both know what we are dealing with before I quote.
- **Do you work with in-house developers?** Often. I can lead, pair, or hand over, and I write things down so the app has an owner after I leave.
- **What happens after launch?** Thirty days of fixes are included. After that there is an optional monthly plan.

## Full-stack (`/fullstack`, `/fullstack/<slug>`)

- Headline *(in code)*: "Uvesh Menpur, building systems end to end."
- Demo admin: https://mosaic-demo-admin.vercel.app

#### Mosaic: this portfolio platform

One monorepo for a personal site with several profiles, a brand site, a headless admin, a public demo admin and a contact service.

- **Slug:** `mosaic`
- **Kind:** open-source
- **Role:** Sole developer
- **Team:** Solo project, AI-assisted **[DUMMY]**
- **Period:** Oct 2026 – now
- **Platforms:** web
- **Tech:** Next.js, Payload, PostgreSQL, Cloudflare Workers, TypeScript, GitHub Actions
- **Demo status:** live
- **Links:** repo: https://github.com/uveshm003/mosaic · live: https://uveshm003.github.io
- **Metrics:** **[DUMMY]**
  - Running cost: ₹0 a month
  - Sites from one admin: 6 (hub, 4 portfolios, brand)
  - JavaScript per page: Under 150 KB
  - Accessibility: WCAG 2.2 AA, checked in CI

**Journey** **[DUMMY]**

| Stage | They | It hurts | The fix |
|---|---|---|---|
| Write | Edits content in the local admin | Content spread across repos and files | Payload is the only writer |
| Publish | Presses Publish | Manual builds and uploads | A GitHub Actions deploy to GitHub Pages |
| Visit | A recruiter opens a portfolio | Slow sites behind servers | Static pages, no server at runtime |
| Contact | Sends a message | Spam and leaked keys | A Worker with Turnstile and an insert-only role |

**Decisions** **[DUMMY]**

- Where does content live? Options: Markdown in the repo / A headless CMS with a database. Chosen: **A headless CMS with a database**. One place to write for six sites, with drafts, validation and a real editing UI.
- Does the site need a server? Options: Server-rendered pages / Static export from a snapshot. Chosen: **Static export from a snapshot**. Nothing to run, nothing to pay for, and nothing for an attacker to call.
- How do test data and production stay apart? Options: Care and checklists / Rules in code. Chosen: **Rules in code**. Seeded documents carry a flag, and a production build refuses any snapshot that contains one.

**Write-up** **[DUMMY]**

> **The problem**
>
> Five portfolio profiles and a brand site, each with its own audience and job, but one place to write content and no server to run or pay for.
>
> **The approach**
>
> Payload is the only writer. A build step exports published content into a typed snapshot, and both Next.js sites are static exports built from it, so nothing calls the admin at runtime.
>
> Environments are separated by code, not care: seeded documents carry a flag, the seed refuses the production database, and a production build fails if the snapshot contains seed data.
>
> The contact form posts to a Cloudflare Worker that checks Turnstile and a honeypot, validates with Zod, inserts into Postgres as a role that can only insert inquiries, and sends one email.
>
> **How it is built**
>
> - **One monorepo** with pnpm workspaces and Turborepo: the personal site, the brand site, the admin, the contact Worker, and shared packages for content types, design tokens and UI.
> - **One design system.** Every portfolio shares one palette, type family and set of components, and keeps its own layout and signature interaction.
> - **Quality gates in CI:** lint, type checks, unit tests, migration checks, an end-to-end crawl of every page, axe accessibility checks in light and dark, keyboard and reduced-motion tests, a JavaScript budget, and Lighthouse.
> - **Images** live in Vercel Blob and are copied into the static build, so the live site never depends on the admin.
>
> **The outcome**
>
> Publishing is a button in the local admin that starts a GitHub Actions deploy to GitHub Pages. A public demo admin, reset every night, lets anyone look around as a read-only reviewer.
>
> **What I learned**
>
> Most of the work was not the pages. It was making the boring parts safe: environments that cannot mix, builds that refuse bad input, and a deploy that anyone could run without knowing how it works.
>

**Architecture** (set in the admin): Local admin, Neon Postgres, Export & build, GitHub Pages, Visitor, Contact Worker, Resend

#### Atomic Dev Tools

44 developer utilities in one fast web app, from JSON and JWT tools to cron and timezone helpers. 43 of them run entirely in the browser.

- **Slug:** `atomic-dev-tools`
- **Kind:** personal
- **Role:** Sole developer
- **Team:** Solo project **[DUMMY]**
- **Period:** Jun 2025 – Sept 2025 **[DUMMY]**
- **Platforms:** web
- **Tech:** Next.js, TypeScript, Turborepo, pnpm
- **Demo status:** private
- **Highlights here:**
  - 44 tools, 43 fully client-side
  - Per-route code splitting for heavy dependencies
  - A generator that scaffolds each new tool
- **Metrics:** **[DUMMY]**
  - Tools: 44
  - Run in the browser: 43 of 44
  - Account needed: None

**Write-up** **[DUMMY]**

> **The problem**
>
> Small, everyday jobs like decoding a JWT, formatting JSON, checking a CIDR range or converting a timestamp meant opening a slow desktop app or pasting tokens and API responses into an ad-heavy third-party site. I wanted one place with no load time, no account and no data leaving the browser.
>
> **The approach**
>
> - **44 tools in one web app,** from JSON and CSV formatting to JWT and hash tools, timezone and cron helpers.
> - **43 run fully client-side.** Tokens and payloads never leave the browser.
> - **Per-route code splitting,** so heavy dependencies load only on the tool that needs them, and the home page stays instant.
> - **A CLI generator** that scaffolds each new tool with its route, tests and listing entry, so adding the forty-fifth takes minutes.
>
> **How it is built**
>
> Next.js and TypeScript in a Turborepo monorepo with pnpm. Each tool is a small, self-contained module with its own input parsing and error messages, and the generator keeps them consistent.
>
> **Key decision**
>
> **Client-side by default.** The one tool that needs a server is the exception, and it says so. Everything else works offline once loaded.
>
> **Where it is**
>
> Feature-complete and in daily use locally. Not deployed publicly yet. Next: a public deployment and a search box that finds a tool by what you paste into it.
>

#### QuickServe

Full details under Flutter above.

- **Highlights here:**
  - Clean, hexagonal Spring Boot backend with ports and adapters
  - Queue-based dispatch on an explicit order state machine
  - Payments HMAC-verified on both the callback and the webhook

**Architecture** (set in the admin): Customer app, Spring Boot API, MySQL, Catalogue cache, Order dispatch, Razorpay, Firebase

#### A parcel import that can resume **[DUMMY]**

A sample dispatch dashboard shows which rows of a courier manifest were accepted, which need attention and when it is safe to retry.

- **Slug:** `dummy-courier-import`
- **Kind:** personal
- **Role:** API and dashboard developer
- **Period:** Jul 2026 – Sept 2026
- **Platforms:** web
- **Tech:** TypeScript, PostgreSQL, Next.js
- **Demo status:** private
- **Highlights here:**
  - Track each manifest from upload through validation to dispatch.
  - Retry a corrected row without booking the other parcels twice.

**Write-up**

> **The interrupted upload**
>
> In this fictional dispatch office, a clerk uploads a manifest just before the afternoon collection. The browser loses its connection halfway through. A single success or failure message gives the clerk no way to tell which parcels have entered the queue.
>
> **Following one parcel**
>
> The upload receives a manifest ID. The worker records a result for each row using that ID and the row number. The dashboard shows accepted rows alongside the original text and the reason each rejected row failed.
>
> **Checking recovery**
>
> The review scenario uses twelve rows. Two have missing postcodes. After correcting them, the clerk resubmits the two rows and sees twelve accepted parcels under the original manifest ID.
>

### Full-stack writing (standalone site)

#### What should a second upload do? **[DUMMY]**

`dummy-manifest-retries` · Sept 2026 · tags: postgresql, queues, testing

**Text**

> A retry button is easy to draw. In this sample courier dashboard, the hard part is telling a clerk what happened to the first upload.
>
> **A test worth keeping**
>
> Give the same manifest to two workers. Pause the first after it stores a parcel and before it acknowledges the job. Let the second finish, then restart the first. The dashboard should show one booking for that row across both attempts.
>
> **What the clerk sees**
>
> The manifest keeps its original reference. Each row shows its last result, so the clerk can correct a postcode and retry just that parcel before the collection van arrives.
>

## Brand & Marketing (`/brand/`, noindex)

- Brand name: Menpur Studio (working name)
- Headline *(in code)*: "Brands are promises, kept in public."

### Essays

#### Why an engineer cares about brand

`engineers-and-brand` · Oct 2026 · tags: brand, product

**Text** **[DUMMY]**

> I build apps for a living. Every app is a promise about how something will feel: fast, calm, trustworthy, fun. The brand makes that promise; the product keeps it.
>
> When the two drift apart, people notice. A brand that says “effortless” on top of a sign-up form with nine fields is a brand people stop believing.
>
> That’s why I care about both. The best work happens when the people writing the promise and the people building it are in the same room.
>
> **Where promises break**
>
> Promises rarely break in the big features. They break in the small ones:
>
> - The loading screen that takes four seconds on a mid-range phone.
> - The error message written by a developer at midnight.
> - The "unsubscribe" link that needs a login.
>
> None of these show up in a brand guideline. All of them show up in reviews.
>
> **What engineers can do**
>
> Ask what the brand promises before building the screen. If the promise is "calm", that is a requirement about animation, copy and how often the app interrupts people, not just a mood board.
>
> **What brand teams can do**
>
> Use the product. Every week, on a normal phone, on a normal connection. The fastest way to find where the promise breaks is to try to keep it yourself.
>

#### Starting with ideas

`starting-with-ideas` · Nov 2026 · tags: brand, notes

**Text** **[DUMMY]**

> Most brands start with a logo and a price list. This one starts with ideas: essays, breakdowns of brands I admire, campaign concepts and notes on what I read.
>
> For the first year there’s no newsletter, no accounts and nothing for sale. Just the work, in public, so anyone can see how I think about brands before I ever ask them for anything.
>
> If it turns into a studio one day, this is where it started.
>
> **What you’ll find here**
>
> - **Essays** on why brands work, and why they stop working.
> - **Brand analyses** of companies that turned a weakness into something people love.
> - **Campaign concepts** for products I’d like to see launched well. Concepts only, never commissioned work.
> - **Book notes** and **research notes** on what I read and test.
>
> **How I choose topics**
>
> Brands I use, brands that surprised me, and problems I meet when building apps: naming, onboarding, the first five seconds of a product.
>
> **What it isn’t**
>
> Not a newsletter, not consulting, and not affiliated with any of the companies discussed. When I write about a brand, it’s my own analysis.
>

#### A name is a promise you can say out loud **[DUMMY]**

`dummy-naming-essay` · Nov 2026 · tags: naming, brand

**Text**

> Before anyone sees a logo, they hear a name, usually from a friend, often over a bad phone line.
>
> **What a good name does**
>
> - **It survives being said once.** Someone hears it and can type it.
> - **It hints, it doesn’t explain.** "Anchor" says grounded; "FocusModeBlockerPro" says nothing anyone wants to repeat.
> - **It leaves room to grow.** A name tied to one feature is a rename waiting to happen.
>
> **What to avoid**
>
> Invented spellings, names that only work in English, and names that need a tagline to make sense.
>
> **A test I use**
>
> Say the name to three people, wait a day, and ask them to spell it. If two of them can, it’s a candidate.
>

### Brand analyses

#### The bike brand that sold the ride, not the bike **[DUMMY]**

`dummy-bike-brand` · Nov 2026 · about Northloop (a fictional brand) · series: Brands that turned a weakness into a ritual · tags: community, positioning, d2c

**Text**

> Its bikes were heavier and pricier than the competition, so it stopped talking about bikes.
>
> **The tension**
>
> Spec sheets were a losing fight. Every comparison showed a lighter, cheaper bike from someone else.
>
> **The move**
>
> - **Weekend group rides** in every city with a store, open to anyone.
> - **A route library** written by riders, not marketers.
> - **Kit and stories** that made the extra weight a badge: built for bad roads.
>
> **Why it works**
>
> People buy into the group before they buy the bike. Once they ride every Sunday with Northloop riders, the spec sheet stops mattering.
>
> **The risk**
>
> Communities can’t be bought, only hosted. The day the rides feel like a sales event, they stop working.
>

#### How a chai chain made waiting part of the brand **[DUMMY]**

`dummy-chai-chain` · Nov 2026 · about Kettle & Co. (a fictional brand) · series: Brands that turned a weakness into a ritual · tags: retail, ritual, positioning

**References**

- Placeholder: an interview with the founder (https://example.com/)

**Text**

> Every outlet is slow on purpose. The brand turned the wait into the thing people talk about.
>
> **The tension**
>
> People want their tea fast, and they also want a reason to stop for five minutes. Most chains solve the first and ignore the second.
>
> **The move**
>
> - **A visible kettle** on every counter, so the wait looks like craft, not delay.
> - **Names called out**, not order numbers.
> - **A small ceremony** when the cup arrives: a saucer, a biscuit, a word.
>
> **Why it works**
>
> A wait you can see feels shorter than one you can’t. A ritual turns a delay into a moment, and a moment is something people come back for and tell their friends about.
>
> **What it costs**
>
> Throughput. Kettle & Co. serves fewer cups an hour than its competitors, and prices accordingly. The ritual is the reason the price holds.
>
> **What others can take from it**
>
> If a weakness can’t be fixed cheaply, it can sometimes be framed. But only if the framing is true: the tea has to be worth the wait.
>

### Campaign concepts

#### Say it out loud: a campaign for SpeakUp

`speakup-campaign` · Oct 2026 · tags: campaign, speakup

**Text** **[DUMMY]**

> SpeakUp is my offline app for practising spoken English. This is a concept for how I’d launch it.
>
> **The insight**
>
> People don’t fail to speak a language because they lack words. They fail because they never practise out loud, and most apps let you avoid it.
>
> **The idea**
>
> Say it out loud. Short films of people practising in the places they actually have a spare minute: a bus stop, a queue, a lift. No signal needed, no account, just a card, a timer and your own voice.
>
> **Who it’s for**
>
> College students and young professionals in Indian cities who read and write English well and freeze when they have to speak it in an interview, a meeting or a call.
>
> **The films**
>
> Three 15-second films, each in one real place:
>
> - **The lift.** A woman reads a card, speaks for thirty seconds between floors, and steps out as the timer ends.
> - **The bus stop.** A student practises an interview answer while the bus is late. The signal bar shows zero.
> - **The queue.** A delivery rider practises ordering at a café, then actually orders.
>
> Each ends on the same line: *Say it out loud.*
>
> **Where it runs**
>
> Short-form video, with paid placement near exam and placement seasons, and posters at metro stations with a QR code to the app.
>
> **How it would be measured**
>
> Installs from each film, the share of new users who finish a first session, and how many come back on day seven.
>

#### The quiet hour: a launch concept for Anchor **[DUMMY]**

`dummy-commute-campaign` · Oct 2026 · tags: campaign, anchor, focus

**Text**

> Anchor is my Android app that starts a focus mode when you tap your phone on an NFC sticker or a printed QR code. This is a concept for how I’d launch it.
>
> **The insight**
>
> Everyone has tried an app blocker. Everyone has turned one off within a minute. The problem isn’t willpower; it’s that the off switch is in your hand.
>
> **The idea**
>
> **The quiet hour.** Put the off switch somewhere else. Short films show people sticking an anchor where their attention should be: on the fridge, by the desk, next to the front door. To end the hour, they have to walk back to it.
>
> **The launch**
>
> - A free printable anchor, so anyone can try it without buying a sticker.
> - A one-week challenge: one quiet hour a day, shared as a single photo of where people put their anchor.
>
> **Why it fits**
>
> The campaign shows the product’s whole idea in one action. No feature list needed.
>

#### The price card at the refill counter **[DUMMY]**

`dummy-refill-counter` · Nov 2026 · tags: retail, packaging, signage

**Text**

> Round Jar is a fictional refill shop. A passer-by holding an empty coffee tin can see the price per kilo through the window. What they want to know is how much it costs to fill their tin.
>
> **The window**
>
> Put three familiar jars beside the price card. Label each with its filled weight and price. Under the smallest jar, the line reads **Bring the jar you already own.** The clerk weighs an empty container before filling it.
>
> **The first week**
>
> Try the display on alternate mornings. Record how many people bring a container to the counter and the first question each person asks. If people still ask whether their own jar is allowed, move the line onto the door.
>

### Book notes

#### Notes on a classic book about positioning **[DUMMY]**

`dummy-positioning-notes` · Oct 2026 · tags: positioning, books

**References**

- Placeholder: book title and author (https://example.com/)

**Text**

> Placeholder notes. Replace them with your own notes on a book you have read.
>
> **Three ideas worth keeping**
>
> 1. **Own one word.** The strongest brands are remembered for a single idea.
> 2. **Compete where the leader can’t follow.** Being second in a crowded category is worse than being first in a smaller one.
> 3. **Say what you are not.** A clear "not for" sharpens who it is for.
>
> **Where I disagree**
>
> The book treats the mind as a fixed ladder. Digital products change faster than that; a position has to be re-earned with every release.
>
> **What I’ll use**
>
> A one-line positioning statement for every project page, written before the first screen.
>

### Research notes

#### What makes an app name easy to say **[DUMMY]**

`dummy-app-names` · Sept 2026 · tags: naming, research

**References**

- Placeholder: source (https://example.com/)

**Text**

> A small, informal test: fifty app names, read aloud once to ten people, who then tried to type them.
>
> **Method**
>
> Each person heard a name once, waited ten seconds, and typed it into a search box. A name counted as "easy" if at least eight of ten typed it correctly.
>
> **What stood out**
>
> - **Two syllables** did best; four or more rarely passed.
> - **A hard first consonant** (k, t, b) helped people hear the start clearly.
> - **Invented spellings** almost always failed, even when the name was short.
>
> **Limits**
>
> Ten people, one city, one language background. Treat it as a hint, not a rule.
>

### Videos

(none)

## Education (resume)

- B.Tech, Information Technology, SAL College of Engineering (Jan 2020 – Jan 2023)
