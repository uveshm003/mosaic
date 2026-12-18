---
dummy: true
slug: dummy-manifest-retries
title: What should a second upload do?
type: essay
site: personal
profiles: [fullstack]
date: 2026-09-18
tags: [postgresql, queues, testing]
---
A retry button is easy to draw. In this sample courier dashboard, the hard part is telling a clerk what happened to the first upload.

## A test worth keeping

Give the same manifest to two workers. Pause the first after it stores a parcel and before it acknowledges the job. Let the second finish, then restart the first. The dashboard should show one booking for that row across both attempts.

## What the clerk sees

The manifest keeps its original reference. Each row shows its last result, so the clerk can correct a postcode and retry just that parcel before the collection van arrives.
