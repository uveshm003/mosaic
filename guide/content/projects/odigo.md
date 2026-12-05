---
# Overrides the real Odigo case study in the preview only. The first sections keep the real
# write-up; the rest extends it from the summary and highlights. Draft to approve.
dummy: true
slug: odigo
team: A team at Kody Technolabs, with hardware, ROS and app engineers
start: 2024-03
end: 2024-12
metrics:
  - label: Displays, one control
    value: '2'
  - label: Shown at
    value: GITEX 2024
journey:
  - stage: Set up
    they: Operator powers on the robot in a mall
    hurts: Two screens to configure separately
    fix: One control for both mirrored displays
  - stage: Run
    they: The robot moves through the venue showing ads
    hurts: Content and motion drift out of sync
    fix: The app listens to ROS events over Socket.IO
  - stage: Update
    they: Operator changes the campaign
    hurts: Someone has to visit the robot
    fix: Content pushed from central control
decisions:
  - question: How does a Flutter app talk to the robot?
    options: [Rewrite the UI natively, Flutter with platform channels to the ROS SDK]
    chosen: Flutter with platform channels to the ROS SDK
    why: Flutter kept the UI fast to build and change; platform channels reached the hardware where it mattered.
---
## The product

Odigo is an advertising robot with two mirrored displays and central control, built at Kody Technolabs for a client.

## What I did

I built the robot’s Flutter app and wired it to the hardware through ROS SDK, platform channels and Socket.IO.

## The challenge

A robot is not a phone. The app runs for hours, on hardware that moves, and has to stay in step with what the robot is doing. Two displays had to show the same content at the same moment, and an operator needed one place to control both.

## How it works

- The Flutter app renders the ad content and mirrors it across both displays.
- Platform channels connect Flutter to the ROS SDK on the device, so the UI can react to the robot’s state.
- Socket.IO carries commands and events between the robot and central control, so campaigns change without anyone touching the robot.

## Where it went

The company showed Odigo at GITEX 2024 and deployed it at LuLu Mall, DLF Mall and Jio World Drive.

## What I learned

Long-running apps on custom hardware fail in ways phones never do: memory that creeps up over a day, sockets that drop when the robot changes floors. Building for recovery mattered more than building for speed.
