# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS, one self-contained `index.html` per trip, hosted on GitHub Pages. No build step, no framework.

## Users

Primarily Stefan himself: a personal archive of his trips, occasionally shown to someone else, mostly from a phone.

## Product Purpose

A lifelong travel journal. The home page (`index.html`) lists trips by year on a map; each trip has its own page with the route, the stops, the days and what happened there. Trips will keep being added over the years, so nothing about one trip belongs at the site level.

## Positioning

Every trip page has its own unique visual style and vibe, tied to that trip, while the home page ties them together.

## Capabilities and Constraints

- Russian copy with an English translation of the same facts; the reader switches in place, and the first visit follows the language of the phone or Telegram.
- Each trip page must work standalone, fast on a phone, with no external map embed required.
- Trips are journals of what happened (past tense), not plans.
- Home page assigns each trip an accent colour (set in the home page's trip list).
- Each trip lives in its own folder `<country>-<year>-<season or month>/` with its own `DESIGN.md`; this file is the only shared record.

## Evidence on Hand

- Route, dates, places, activities for each trip, in the trip pages.
- Photos only where the trip has real ones; never invent or use stand-in photos.

## Product Principles

1. Each trip is its own world; never copy one trip's look onto another.
2. Facts first: places, dates and routes are true; don't add claims that weren't in the source.
3. Phone-first and quick: no heavy embeds, motion that survives a mid-range phone.
