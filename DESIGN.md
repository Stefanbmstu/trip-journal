---
name: Travel journal (trip-journal)
description: A lifelong travel journal in which every trip page owns its own visual world. The tokens below belong to ONE world only, the spring 2026 Philippines page (ph-2026-spring/index.html), "Boarding passes in Philippine flag livery". They are not a site-wide system and must not be reused on other trips.
# SCOPE: every color, type, radius, spacing and component token in this frontmatter
# is local to ph-2026-spring/index.html (its :root custom properties). Other trip
# pages (e.g. ph-2027-jan, parchment world) and the home page have their own systems.
colors:
  flag-blue: "#0038a8"
  blue-deep: "#002c86"
  blue-night: "#061e5c"
  flag-red: "#ce1126"
  stamp-red: "#b80e20"
  sun-yellow: "#fcd116"
  ticket-paper: "#f7f8fc"
  stub-paper: "#eceff8"
  ink: "#0a1636"
  ink-muted: "#3c4a72"
  ink-label: "#5a6690"
  rule-line: "#d5dbea"
  chart-sea: "#1550c0"
  motto-tint: "#dfe6ff"
  night-text: "#b9c6ef"
  white: "#ffffff"
  chart-label-land: "#7388c2"
  chart-label-water: "#a9bcf0"
typography:
  display:
    fontFamily: "Unbounded, Arial Black, sans-serif"
    fontSize: "clamp(40px, 11.6vw, 96px)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Fira Sans Extra Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(50px, 14vw, 80px)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Golos Text, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 500
    lineHeight: 1.45
  body:
    fontFamily: "Golos Text, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Fira Sans Extra Condensed, Arial Narrow, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.1em"
  stamp:
    fontFamily: "Fira Sans Extra Condensed, Arial Narrow, sans-serif"
    fontSize: "18px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.07em"
rounded:
  livery: "2px"
  focus: "4px"
  tag: "6px"
  chip: "8px"
  stamp: "10px"
  pass: "16px"
  pill: "999px"
spacing:
  pass-inset: "22px"
  pass-inset-mobile: "18px"
  field-row: "12px"
  field-col: "18px"
  pass-gap: "22px"
  pass-gap-desktop: "28px"
  stub-width: "120px"
  stub-height-mobile: "128px"
components:
  pass:
    backgroundColor: "{colors.ticket-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pass}"
    padding: "0 22px 22px"
  pass-stub:
    backgroundColor: "{colors.stub-paper}"
    textColor: "{colors.ink}"
    width: "{spacing.stub-width}"
    padding: "58px 12px 18px"
  stamp-red:
    textColor: "{colors.stamp-red}"
    typography: "{typography.stamp}"
    rounded: "{rounded.stamp}"
    padding: "7px 13px"
  stamp-blue:
    textColor: "{colors.flag-blue}"
    typography: "{typography.stamp}"
    rounded: "{rounded.stamp}"
    padding: "7px 13px"
  route-strip-stop:
    backgroundColor: "{colors.blue-night}"
    textColor: "{colors.white}"
    rounded: "{rounded.chip}"
    padding: "6px 8px 5px"
  route-strip-stop-active:
    backgroundColor: "{colors.sun-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "6px 8px 5px"
  date-tag:
    backgroundColor: "{colors.flag-red}"
    textColor: "{colors.white}"
    rounded: "{rounded.tag}"
    padding: "0.28em 0.5em 0.32em"
  back-link:
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "10px 14px 10px 10px"
---

# Design System: Travel journal (trip-journal)

## Overview

### Site level: every trip owns its world

This project is a lifelong travel journal: one self-contained `index.html` per trip, plus a home page that lists trips by year on a map. The site has **no shared visual system for trip pages**. Product principle 1 is binding: each trip is its own world, and one trip's look is never copied onto another. What ties the trips together is the home page, which gives each trip an accent colour (spring 2026: `#17705f`, January 2027: `#bf4a2a`) and links to it; every trip page in turn carries a back link to the journal.

Durable site-wide constraints that every world must honour (from PRODUCT.md, not from any one world): Russian copy in the past tense; phone-first and fast; no external map embed; facts (places, dates, routes) true to the source; no invented or stand-in photography where none exists.

Existing worlds:

- **Spring 2026, Philippines** (`ph-2026-spring/index.html`): "Boarding passes in Philippine flag livery". Documented below.
- **January 2027, Philippines** (`ph-2027-jan/index.html`): parchment world. Exists; not documented here.
- **Home page** (`index.html`): exists; not documented here.

A new trip gets a new world. Record it as its own section in this file; do not extend the spring 2026 tokens to it.

### World: Spring 2026, "Boarding passes in Philippine flag livery"

**Creative North Star: "Boarding passes in Philippine flag livery"**

The trip is told as a stack of boarding passes, one per leg, printed on white ticket stock and laid on a drenched Philippine-blue ground. The flag supplies the entire palette and its devices: blue for the field, red for ink stamps, arrows and the livery stripe, sun yellow for the eight-ray sun and for whatever is live on the route. The page opens on a master pass that prints out of a kiosk slot under a slowly turning sun, then hands over to a sticky route strip and a hand-drawn SVG chart of the archipelago, where each leg's arc draws as its pass comes into view and the pass's rubber stamp slams onto its stub.

Density is ticket-like: big IATA codes, small spaced condensed caps for field labels, tabular numbers, dashed perforation rules. The prose is short (a one-line lede per pass, then a terse day log). There are no photographs; the map, the flag mark, the sun and the stamps carry all the imagery.

**Key Characteristics:**
- Drenched flag-blue ground in three depths (field, journey, night bars); white ticket stock on top.
- Every pass carries a flag livery block and a blue/red split rule in its header.
- Giant condensed IATA codes as the headline voice; Unbounded only for the trip title and the farewell line.
- Perforated stub with punched notches, a real Code 128 barcode, and red or blue rubber stamps.
- Sun yellow marks "live" state only: active strip stop, live map arc, travelling marker.
- One slam per pass; finished state shown under reduced motion.

## Colors

The flag's tricolour plus its sun, on paper-white stock and blue-black ink.

### Primary
- **Flag Blue** (#0038a8): The page ground (hero body), the arrival code on every leg pass, blue stamps, the first of each four-stop group in the master route chain, the blue half of the pass header rule.
- **Blue Deep** (#002c86): The journey band behind the map and pass stack, one step darker than the hero so the passes read as laid on a table.
- **Blue Night** (#061e5c): The sticky route strip, the footer, the kiosk printer slot, and the scrollbar track.

### Secondary
- **Flag Red** (#ce1126): Livery stripe on the pass header and stub, the "весна 2026" date tag, transport arrows and via-icons, day-log headings, map stop pins and code flags, the departure code on the final pass.
- **Stamp Red** (#b80e20): Rubber-stamp ink only. One step deeper than Flag Red because stamps print with `mix-blend-mode: multiply` and a grain mask on pale stub paper.

### Tertiary
- **Sun Yellow** (#fcd116): The eight-ray sun mark (hero and footer), the active route-strip stop, completed strip codes, done and live map arcs, the travelling plane marker, focus rings, text selection, map caption highlight, the "Mabuhay!" greeting.

### Neutral
- **Ticket Paper** (#f7f8fc): Pass body and map landmass (a near-identical #f2f5fd on the chart).
- **Stub Paper** (#eceff8): The tear-off stub, behind the perforation dots and stamps.
- **Ink** (#0a1636): Pass text, departure codes, barcodes.
- **Ink Muted** (#3c4a72): Pass kind line, city names under codes, day-log items, stub dates.
- **Ink Label** (#5a6690): Field labels (dt) and perforation dots. Holds 4.9:1 on stub paper; do not go lighter.
- **Rule Line** (#d5dbea): Dashed field separators and the livery block hairline.
- **Chart Sea** (#1550c0): The map's sea, deepening through a four-step bathymetry ramp (#0f47b3, #0a3ea6, #06359a, #022d8c) toward Blue Deep.
- **Motto Tint** (#dfe6ff) and **Night Text** (#b9c6ef): Pale-blue text on the blue fields (motto, map caption, footer).
- **White** (#ffffff): Default text on every blue field (hero title, date tag, back link, strip codes, map code-flag text).
- **Chart Label, Land** (#7388c2): Island names set on the landmass (Лусон, Самар, Минданао, Палаван). Measured 3.19:1 on #f2f5fd: below 4.5:1, accepted only as large uppercase map annotation (14.5px 600, 17px on phones); never for reading text.
- **Chart Label, Water** (#a9bcf0): Sea names (at 0.8 opacity) and island names that sit on water (`.isl.w`, at 0.9 opacity: Миндоро, Панай, Бохол). Measured over the lightest sea #1550c0: 3.79:1 solid, 3.36:1 at 0.9, 2.97:1 at 0.8; 4.6–6.3:1 over the deepest ramp step #022d8c. Below 4.5:1 on light sea; map annotation only.

### Named Rules
**The Flag-Only Palette Rule.** Every hue on the page comes from the Philippine flag (blue, red, white, sun yellow) or is a tonal step of one. No fourth hue, no gradients other than the hard 50/50 blue/red header rule.

**The Sun Means Live Rule.** Sun yellow on the route marks the present: the active stop, the live arc, the moving marker. Do not use it for static decoration inside the journey band.

## Typography

**Display Font:** Unbounded 600/800 (with Arial Black)
**Headline / Label Font:** Fira Sans Extra Condensed 500/600/800 (with Arial Narrow)
**Body Font:** Golos Text 400/500/600 (with system-ui)

All three are self-hosted from `ph-2026-spring/fonts/` (Fontsource, OFL, latin + cyrillic subsets) with `font-display: swap`.

**Character:** A wide, round, heavy display face for the trip's name against a tight airline-ticket condensed face for codes and labels, with a plain Cyrillic-friendly grotesque for reading.

### Hierarchy
- **Display** (Unbounded 800, clamp(40px, 11.6vw, 96px), 0.92, -0.03em): "Филиппины" in the hero only. Unbounded 600 also sets the red date tag (clamp(17px, 4.4vw, 30px), so 30px at most) and the farewell lede on the final pass (clamp(18px, 4.6vw, 24px), 1.32).
- **Headline** (Fira Sans Extra Condensed 800, clamp(50px, 14vw, 80px), 0.86): IATA codes on leg passes. Same face at 40px on the stub (36px under 640px), min(52px, 5.8cqi) in the master route chain (all eight codes and seven chevrons on one line, justified edge to edge; about 17px on a 375px phone), 19px in the route strip, 18px on map code flags.
- **Title** (Golos Text 500, 17px, 1.45, max 52ch): The one-line lede on each pass; the master pass's passenger fields at 600 17px.
- **Body** (Golos Text 400, 15px, 1.5): Day-log items in Ink Muted. Field values at 600 16px with tabular numerals.
- **Label** (Fira Sans Extra Condensed 600, 12px, 0.1em, uppercase): Field labels (dt). The same voice at 13px/0.09em for the pass kind line, transport mode and day-log headings; 13px/0.08em for the map caption; 15px/0.06em for the back link.
- **Stamp** (Fira Sans Extra Condensed 800, 18px, 0.07em, uppercase; 16px under 640px): Stamp words; the date line beneath at 700 12.5px/0.1em.
- **Chart labels** (Fira Sans Extra Condensed): island names 600 14.5px/0.1em uppercase (17px/0.05em under 640px); sea names 500 17px/0.12em (22px/0.08em under 640px), small seas 12.5px; graticule ticks and scale 500 13px (17px under 640px).

### Named Rules
**The Code Is the Headline Rule.** On a leg pass the largest type is always the pair of three-letter codes, departure in Ink and arrival in Flag Blue. Place names sit beneath them in body type, never above.

## Layout

Phone first. The hero runs full-bleed with 20px side padding (36px from 640px, centred on a 1240px column from 1024px). The master pass sits in a "kiosk" (max 880px) under a 14px printer slot. Below it the route strip sticks to the top of the viewport and scrolls horizontally with snap.

The journey band holds the map and the pass stack. Under 1024px they stack: map first (max 78vh), passes below in a single column with a 22px gap. From 1024px the band becomes a 5:6 two-column grid (48px gap) with the map sticky at top 84px beside the passes (28px gap). Passes scroll to 96px below the top so the strip never covers their header.

Inside a pass: a main column (22px inset, 18px on phones) and a 120px stub column. Fields flow in an auto-fit grid of min 104px tracks (12px rows, 18px columns); the day log in auto-fit 200px tracks. Under 640px the stub moves below the main column as a 128px horizontal band, with the notches moving to the sides.

## Elevation & Depth

Depth is physical and singular: paper lying on a blue table. Each pass wrapper carries one soft drop shadow; the printer slot is an inset well. Stamps sit into the paper via multiply blending, not above it. Nothing else casts a shadow.

### Shadow Vocabulary
- **Ticket on table** (`filter: drop-shadow(0 14px 22px rgba(0,12,50,.38))`): Every pass wrapper. A filter, not box-shadow, so it follows the punched notches.
- **Printer slot** (`box-shadow: inset 0 3px 6px rgba(0,0,0,.55), 0 1px 0 rgba(255,255,255,.25)`): The kiosk slot only.
- **Livery hairline** (`box-shadow: 0 0 0 1px #d5dbea, 0 1px 2px rgba(10,22,54,.12)`): The flag block in the pass header.

### Named Rules
**The One Paper Layer Rule.** Passes are the only raised surface. Strip, map and footer are flat bands of the blue field.

## Shapes

Gently rounded ticket stock (16px) with two half-circle notches (11px radius) punched where the stub tears off, cut by CSS mask so the background shows through. The stub's edge is a column of 1.6px perforation dots every 11px (a row on phones). Stamps are double-ruled rounded rectangles (10px, 3px rule with an inner paper gap) rotated about -9deg (blue stamps +7deg). The date tag is a 6px-rounded red label tilted -2deg. Chips in the strip are 8px; the back link is a full pill. Dashed lines mean "route" or "tear": the via line between codes, the field separators, the unvisited map legs.

## Components

### Boarding Pass (signature)
- **Character:** A real airline pass, one per leg, in flag livery.
- **Structure:** Header (46px; 42px on phones) with the flag livery block (68x34px), kind line ("Талон 2 / 8") and transport mode with icon at right; a 3px rule split 50/50 Flag Blue / Flag Red. Then the route row (code, dashed red via line with transport icon, code), the field grid above a dashed rule, the lede, and the day log.
- **Stub:** Stub Paper, perforated left edge, code at 40px, date, the stamp zone, a Code 128 barcode generated from the stub code. From 640px a 3px red livery line crosses the stub at header height.
- **Variants:** Master pass (passenger, dates, class, eight-code route chain with red chevrons, four counts, "На посадку" link on the stub); final pass (arrival code in Flag Red, lede set in Unbounded).
- **Hover (desktop only):** lifts 4px and tilts -0.4deg over 0.5s.

### Rubber Stamp
- **Style:** Stamp Red (or Flag Blue for a second stamp), 3px double rule, three five-point stars above the word, optional date beneath, grain mask, multiply blend.
- **Behaviour:** Hidden at scale 1.9 until 45% of its pass is visible, then slams in over 0.5s on `cubic-bezier(.2,1.6,.4,1)` with a short blur; a second stamp follows 160ms later. Reduced motion shows it in place.

### Route Strip (navigation)
- **Style:** Blue Night sticky bar; each stop is a code (19px condensed 800) over a date (11px, #9fb0e6), joined by dotted connectors.
- **States:** Hover, 10% white wash; focus, 2px Sun Yellow outline offset 3px with a 4px radius (site-wide focus ring); visited, code turns Sun Yellow; active, Sun Yellow chip with Ink text. The final stop is a departure icon.

### Route Chart
- **Style:** Hand-built SVG chart: bathymetric blue sea, paper landmass, 12% white graticule, condensed island and sea names (land labels in Chart Label Land, labels on water in Chart Label Water), scale bar. Stops are paper circles with red rings and red code flags; the active stop turns sun with an ink flag.
- **Behaviour:** Unvisited legs are dotted white at 50%; done legs Sun Yellow 2px; the live leg 3.4px with a plane (or transport icon in a sun disc) easing along it over 1.4s (ease-out quart). Strokes and labels scale up under 640px.

### Back Link
- **Style:** Condensed 600 15px uppercase with an arrow icon, pill hit area; 12% white wash on hover. Top of hero and in the footer.

### Date Tag
- **Style:** Unbounded 600 on Flag Red, 6px radius, rotated -2deg, under the hero title.

## Do's and Don'ts

These apply to the spring 2026 page only.

### Do:
- **Do** keep every hue on the page within the flag: #0038a8 family, #ce1126 / #b80e20, #fcd116, paper and ink.
- **Do** give every pass the livery header: flag block plus the 50/50 blue/red 3px rule.
- **Do** set codes in Fira Sans Extra Condensed 800 and labels in its 600 at 12px/0.1em uppercase in Ink Label.
- **Do** reserve Sun Yellow on the route for live and completed state.
- **Do** stamp each pass once on arrival and show the finished state under reduced motion.
- **Do** generate barcodes as real Code 128 from the stub code, not as decorative stripes.

### Don't:
- **Don't** fall back to a vertical timeline of rounded cards with coloured dots, or embed a Google map.
- **Don't** add photographs, stand-in or otherwise.
- **Don't** add a second raised surface or any shadow beyond the one ticket drop shadow and the slot well.
- **Don't** lighten field labels below #5a6690 on stub paper.
- **Don't** use the chart label colours (#7388c2, #a9bcf0) outside map annotation; both are under 4.5:1 on their grounds.
- **Don't** carry these tokens, the livery, or the boarding-pass form onto another trip page or the home page.
