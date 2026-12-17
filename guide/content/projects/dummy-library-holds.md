---
dummy: true
slug: dummy-library-holds
title: A pickup shelf for library holds
summary: In this sample case study, a neighbourhood library gives each reserved book a shelf code so readers can find it on their lunch break.
profiles: [product]
kind: personal
role: Product designer and engineer
start: 2026-08
end: 2026-10
platforms: [web]
tech: [TypeScript, PostgreSQL]
highlights:
  product:
    - Tested the pickup flow with two readers who had reserved the same title.
    - Moved the ready notice to the moment the librarian shelves the book.
journey:
  - stage: Reserve
    they: Places a hold on a book.
    hurts: The catalogue gives no pickup date.
    fix: Show the branch and the expected pickup window.
  - stage: Collect
    they: Looks for the book during a lunch break.
    hurts: Two copies have the same cover.
    fix: Match the code in the ready notice to the slip on the reserved copy.
decisions:
  - question: When should a reader get the ready notice?
    options: [When a copy is returned, When the librarian records the shelf code]
    chosen: When the librarian records the shelf code
    why: A returned book can spend a whole morning on the sorting trolley.
compare:
  beforeTitle: At the counter
  before: [Queue to ask about a hold, Wait while staff search the trolley]
  afterTitle: At the shelf
  after: [Read the shelf code in the notice, Match the code and check out]
---
## The missed pickup

In this fictional branch, a reader gets a ready notice at 9 am. At noon the book is still on the returns trolley. The librarian can see who reserved it, but the reader has already spent most of lunch in the queue.

## Trying the change

The prototype prints a short code on a slip inside the book. Shelving the book triggers a message with that code and the branch address. A second reader picking up the same title gets a different code.

## What to check in a pilot

Count visits where a reader with a ready notice leaves without their book. Ask staff to record whether the book was missing, shelved under another code or collected by someone else.
