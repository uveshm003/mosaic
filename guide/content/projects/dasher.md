---
# Overrides the real Dasher case study in the preview only. The first sections keep the real
# write-up; the rest extends it from the summary and highlights. Draft to approve.
dummy: true
slug: dasher
team: Core team at Kody Technolabs; I led the advertisement panel
start: 2023-10
end: 2024-06
metrics:
  - label: Display panels
    value: '9'
  - label: Ad changes on site
    value: None needed
journey:
  - stage: Plan
    they: The client plans a campaign for the robot
    hurts: Content was loaded by hand
    fix: A schedule set ahead of time
  - stage: Deliver
    they: New files go to the robot
    hurts: Someone had to visit the robot
    fix: Remote file transfer
  - stage: Show
    they: The panel plays the right ad at the right time
    hurts: null
    fix: Dynamic scheduling on the device
compare:
  beforeTitle: Before
  before: [Ads loaded by hand, A visit for every change, One fixed playlist]
  afterTitle: With the ad panel
  after: [Ads scheduled ahead, Files sent remotely, Content changes by time of day]
---
## The product

Dasher is a delivery robot with nine integrated display panels, built at Kody Technolabs for a client.

## What I did

I was one of the core developers and the primary developer of the advertisement panel: it schedules content dynamically and receives files remotely, so the robot’s ads can change without anyone touching it.

## The challenge

A delivery robot that also shows ads has two jobs, and the ad panel must never get in the way of the first. Content had to update while the robot was in service, over connections that come and go.

## How it works

- **Scheduling on the device.** The panel holds a schedule and plays the right content at the right time, even offline.
- **Remote file transfer.** New ads arrive in the background and switch in only when the transfer is complete and checked.
- **Built with Flutter and Kotlin** on top of the ROS SDK, so the panel knows what the robot is doing.

## Key decision

**Push content, don’t visit the robot.** Remote transfer with a schedule meant campaigns could change daily without an engineer on site.

## What I learned

Treat every transfer as one that might fail halfway. Checking files before switching them in saved the panel from ever showing a half-downloaded ad.
