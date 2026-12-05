---
# Overrides the real QuickServe case study in the preview only. The real write-up is kept and
# extended from the resume bullets and highlights. Draft to approve.
dummy: true
slug: quickserve
team: Solo project
start: 2025-01
end: 2025-05
metrics:
  - label: Screens on one design system
    value: '14'
  - label: Payment checks
    value: Callback and webhook, HMAC
compare:
  beforeTitle: Calling around
  before: [No guaranteed availability, Price agreed at the door, No record once someone turns up]
  afterTitle: QuickServe
  after: [Partners accept or decline, Price checked on the server, Every order moves through clear states]
---
## The problem

Booking a cleaning, repair or appliance service usually means calling around or using a classifieds listing, with no guaranteed availability, no clear pricing and no accountability once someone turns up.

QuickServe models the alternative end to end: the customer picks a service with a price checked on the server, books a slot, pays online or cash on delivery, and the order goes to a pool of partners who can accept or decline. The customer then chooses among the partners who accepted.

## The approach

**The customer app** is Flutter: browse verified services, book a slot, pay in-app and track the job live. It runs on a reusable 14-screen design system, a five-tab shell that keeps each tab’s state and scroll, OTP login and Razorpay checkout.

**The backend** is Spring Boot on Java 21 with clean, hexagonal architecture: a framework-free domain, and ports and adapters for MySQL, Redis, Razorpay and Firebase.

**Dispatch** is an asynchronous, queue-based state machine on AWS SQS, with payment status tracked independently, so a slow payment never blocks a booking and a failed dispatch never loses a payment.

**Payments** are verified twice: the client callback and the webhook are both checked with HMAC, and sessions use JWT access and refresh tokens.

One fix worth keeping: newer releases of the Razorpay Flutter plugin broke the Android manifest merge and older ones used a removed API, so the plugin and its native checkout are pinned to a known-good pair, with the reason written down in the repo.

## Key decisions

**Let the customer choose.** Sending an order to a pool and letting the customer pick among partners who accept builds trust in both directions.

**The server decides the price.** The app shows prices, but only the server sets them, so a modified client can’t change what a customer pays.

## Where it is

A side project. The backend has been deployed, but there are no real users yet.
