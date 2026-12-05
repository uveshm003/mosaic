---
# Fictional freelance case study, for the preview only.
dummy: true
slug: dummy-stock-dashboard
title: Stock dashboard for a distributor
summary: A web dashboard and a warehouse scanner app that replaced three spreadsheets for a regional distributor.
kind: freelance
role: Built the dashboard, the API and the scanner app
team: Me, with the distributor’s two warehouse leads testing every week
start: 2025-11
end: 2026-01
platforms: [android, web]
tech: [Flutter, Dart, Spring Boot, Java, MySQL]
demoStatus: private
profiles: [freelance]
highlights:
  freelance:
    - Barcode scanning on low-cost Android phones
    - Live stock across two warehouses
    - One source of truth instead of three spreadsheets
metrics:
  - label: Stock counts
    value: Daily, not monthly
  - label: Orders promised but out of stock
    value: Close to none
---
## The client

A regional distributor of household goods with two warehouses and a sales team on the road. Stock lived in three spreadsheets that never agreed, so sales promised orders for items that were not on the shelf.

## What I built

**A scanner app in Flutter** for the warehouse, running on the low-cost Android phones the staff already had. Scan in, scan out, scan to count. It works offline in the back of the warehouse and syncs when it reaches Wi-Fi.

**An API in Spring Boot** with MySQL, holding one stock ledger per warehouse. Every movement is a row; the stock level is the sum, so nothing is ever overwritten.

**A web dashboard** for sales and management: live stock per warehouse, items running low, and a history for any product.

## Key decisions

**A ledger, not a counter.** Storing movements instead of totals made every number explainable, and made the first audit take an hour instead of a week.

**Use the phones they have.** A dedicated scanner would have doubled the budget. A good camera scanner on existing phones did the job.

## What changed

Stock is counted daily instead of monthly, and sales see what is actually on the shelf before they promise it.
