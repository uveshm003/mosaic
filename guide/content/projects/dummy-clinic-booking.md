---
# Fictional freelance case study, for the preview only.
dummy: true
slug: dummy-clinic-booking
title: Clinic booking app
summary: A Flutter app for a chain of clinics where patients book a slot, pay ahead and get a reminder, with a small web admin for the front desk.
kind: freelance
role: Designed and built the app and the admin
team: Me, with the clinic’s operations lead as product owner
start: 2026-03
end: 2026-05
platforms: [android, ios, web]
tech: [Flutter, Dart, Firebase, Razorpay, Next.js]
demoStatus: private
profiles: [freelance]
featured: [freelance]
highlights:
  freelance:
    - Booking in three taps
    - UPI payment before the visit
    - Reminders the day before, by push and SMS
metrics:
  - label: Missed appointments
    value: Down about 40%
  - label: Time to first release
    value: 7 weeks
  - label: Front-desk calls
    value: About half as many
---
## The client

A chain of four clinics. Patients booked by phone, the front desk kept a paper register, and about one in five people missed their slot. Mornings went on the phone instead of on patients.

## What they needed

- Patients book and pay without calling.
- The front desk sees the day at a glance and can move appointments.
- Fewer no-shows, without anyone ringing patients the night before.

## What I built

**A patient app in Flutter** for Android and iOS. Pick a clinic, a doctor and a slot, pay with UPI through Razorpay, and get a confirmation. Reminders go out the day before by push and SMS, with a one-tap cancel that frees the slot for someone else.

**A front-desk admin in Next.js.** A day view per doctor, walk-ins added in two taps, and a search that finds a patient by phone number.

**Firebase** for auth, data and notifications, so the clinic has nothing to host.

## How it went

- **Week 1:** a call with the operations lead and a morning at the front desk, watching how bookings actually happen.
- **Weeks 2 to 6:** a working build every Friday, installed on the staff’s own phones.
- **Week 7:** store listings, release builds and a handover session with the front desk.

## What changed

Missed appointments dropped by about 40% in the first two months, mostly because of the reminders and the one-tap cancel. Front-desk calls roughly halved.

## What I would do next

Online prescriptions after the visit, and a waiting-room screen that shows who is next.
