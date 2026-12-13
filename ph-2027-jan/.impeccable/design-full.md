---
name: "January 2027, Coron — El Nido: captain's log by lantern light"
description: The visual world of one trip page only, the January 2027 Coron — El Nido trip (index.html in this folder). Every trip in the journal owns its own world; never reuse these tokens on another trip.
colors:
  sealing-wax: "#8e2416"
  lantern-gold: "#d9a441"
  parchment: "#ead7a8"
  log-ink: "#2a1a0c"
  deck-plank: "#24140a"
  night-hold: "#120904"
  candle-cream: "#f5e8c4"
  wax-lettering: "#f5e0b0"
  chart-sea-ink: "#5a3a16"
  rope-hemp: "#c9a468"
  rope-shadow: "#7d5a2a"
  footer-tallow: "#cbb88e"
typography:
  display:
    fontFamily: "Cormorant SC, serif"
    fontSize: "clamp(52px, 11vw, 148px)"
    fontWeight: 700
    lineHeight: 1.05
  headline:
    fontFamily: "Cormorant SC, serif"
    fontSize: "clamp(38px, 5.6vw, 68px)"
    fontWeight: 700
    lineHeight: 1.05
  title:
    fontFamily: "Cormorant SC, serif"
    fontSize: "29px"
    fontWeight: 700
    lineHeight: 1.05
  body:
    fontFamily: "PT Serif, Georgia, serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  script:
    fontFamily: "Marck Script, cursive"
    fontSize: "clamp(24px, 3.4vw, 40px)"
    fontWeight: 400
  label:
    fontFamily: "Cormorant SC, serif"
    fontSize: "18px"
    fontWeight: 700
rounded:
  mast: "4px"
  rope: "5px"
  round: "50%"
spacing:
  page-pad: "clamp(14px, 4vw, 48px)"
  scroll-pad-block: "clamp(34px, 5vw, 64px)"
  scroll-pad-inline: "clamp(18px, 4.5vw, 60px)"
  entry-row: "22px"
  container: "1180px"
components:
  button-primary:
    backgroundColor: "{colors.sealing-wax}"
    textColor: "{colors.candle-cream}"
    typography: "{typography.label}"
    padding: "12px 24px"
  nav-bar:
    backgroundColor: "{colors.night-hold}"
    textColor: "{colors.parchment}"
    typography: "{typography.label}"
    padding: "12px 8px 14px"
  parchment-scroll:
    backgroundColor: "{colors.parchment}"
    textColor: "{colors.log-ink}"
    padding: "clamp(34px, 5vw, 64px) clamp(18px, 4.5vw, 60px)"
  date-seal:
    backgroundColor: "{colors.sealing-wax}"
    textColor: "{colors.wax-lettering}"
    size: "56px"
---

# Design System: January 2027, Coron — El Nido

## Overview

**Creative North Star: "Captain's log by lantern light"**

The page is a pirate captain's log written at night below deck. Everything sits on dark ship planks; the content is parchment scrolls nailed to the boards, the route is an old hand-drawn sea chart with a dashed course and a rocking ship, and each day of the log is sealed with red wax. Light comes from lanterns: warm gold glows, drifting fog over the hero photograph, a swinging lantern in the corner.

It is dense and theatrical on purpose: textures, ropes, nails and seals carry the story, while the text itself stays a calm book serif on parchment so the days remain easy to read on a phone.

**Key Characteristics:**
- Dark plank ground, parchment as the only reading surface.
- Hand-drawn sea charts instead of any map embed.
- Wax seals as dates, Roman numerals and small-caps headings as ship-log typography.
- Ambient motion (sailing course, rocking ship, swinging lantern, fog) that stops entirely under reduced motion.

## Colors

A candlelit palette: wood browns, parchment, sealing-wax red and lantern gold.

### Primary
- **Sealing Wax** (#8e2416): headings on parchment, wax date seals, the dashed course on the charts, the primary button.

### Secondary
- **Lantern Gold** (#d9a441): script lines on dark ground, button inner rim, nav hover, lantern glow.

### Neutral
- **Parchment** (#ead7a8): the scrolls; also nav text and the outline behind chart place names.
- **Log Ink** (#2a1a0c): all body text and line drawings on parchment.
- **Deck Plank** (#24140a): page ground under the plank texture.
- **Night Hold** (#120904): fixed nav bar and the footer strip.
- **Candle Cream** (#f5e8c4): text on the hero photograph and on buttons.
- **Wax Lettering** (#f5e0b0): numerals inside the seals.
- **Chart Sea Ink** (#5a3a16): sea names on the charts.
- **Rope Hemp** (#c9a468) and **Rope Shadow** (#7d5a2a): the twisted rope under the nav and around the photo band.
- **Footer Tallow** (#cbb88e): footer text.

### Named Rules
**The Candlelight Rule.** No cool hues anywhere except the photograph itself; every colour is wood, paper, wax or flame.

## Typography

**Display Font:** Cormorant SC (with serif)
**Body Font:** PT Serif (with Georgia, serif)
**Script Font:** Marck Script (with cursive)

**Character:** Engraved small caps for everything a captain would title, a sturdy book serif for the entries, and a handwritten Cyrillic script for asides, weekdays and place names on the charts.

### Hierarchy
- **Display** (700, clamp(52px, 11vw, 148px), 1.05): the trip title over the hero photograph.
- **Headline** (700, clamp(38px, 5.6vw, 68px), 1.05): harbour headings on the scrolls, centred, in Sealing Wax.
- **Title** (700, 29px): each day's entry heading, in Sealing Wax.
- **Body** (400, 17px, 1.55): entry text in Log Ink.
- **Script** (clamp(24px, 3.4vw, 40px)): taglines and sub-headings; 16–17px for weekdays under the seals; 32–40px for chart place names.
- **Label** (700, 18px): nav links, buttons, Roman numerals of the code.

### Named Rules
**The Hand and the Press Rule.** Script is for what a hand would write (asides, names on a chart); small caps for what a press would set (titles, numerals). Never body text in script.

## Layout

A centred column up to 1180px with fluid side padding (clamp(14px, 4vw, 48px)). Each harbour is one parchment scroll; on wide screens a scroll splits into two columns, the sticky chart beside the list of days, and collapses to one column under 900px. A day entry is a three-column row: seal, line icon, text; under 560px the icon drops out. Scrolls are slightly rotated (−1° to +0.9°) so the board looks hand-pinned. A full-bleed sepia photo band framed by ropes separates the harbours.

## Elevation & Depth

Lifted and physical. Parchment floats above the planks with a heavy cast shadow and burnt inner edges; charts and seals cast small warm shadows. Depth is always warm brown or black, never grey.

### Shadow Vocabulary
- **Pinned scroll** (`box-shadow: 0 18px 28px #000a` on the scroll's backing, plus `inset 0 0 70px #7a4a14aa, inset 0 0 16px #4a2604cc` burn): every parchment scroll.
- **Chart on parchment** (`box-shadow: 0 10px 26px #3c1d0388`): the sea charts.
- **Wax seal** (`filter: drop-shadow(0 3px 3px #3c1d0388)`): date seals.
- **Rope** (`box-shadow: 0 3px 6px #0009`): rope under the nav and the photo band.

## Shapes

Torn and organic rather than geometric: parchment edges are clipped torn paper, seals are irregular wax blobs rotated differently per row, nails and lantern halos are circles. Straight lines appear only as double rules and dashed dividers between entries, like ruled log pages.

## Components

### Buttons
- **Shape:** square corners.
- **Primary:** Sealing Wax fill, Candle Cream small caps, 1px Lantern Gold border with an inner wax-and-gold double rim, 12px 24px.
- **Hover:** brightens and lifts 2px.

### Navigation
- **Style:** fixed bar in Night Hold with Parchment small caps, centred links, a twisted rope as its lower edge. Hover turns a link Lantern Gold.

### Parchment Scroll (signature)
The main container: parchment with faint stains, burnt inner edges, a torn clip-path edge, two brass nails in the top corners (hidden on phones).

### Date Seal (signature)
A red wax seal (56px) with the day number in Wax Lettering small caps, the weekday in script beneath; the seal shape turns per row so no two look stamped from one die.

### Sea Chart (signature)
Hand-drawn SVG chart: dashed Sealing Wax course animated as sailing, a rocking ship, script place names outlined in Parchment, small-caps cartouche and compass. Place marks link to Google Maps.

## Do's and Don'ts

### Do:
- **Do** put all reading text on Parchment (#ead7a8) in Log Ink (#2a1a0c).
- **Do** date each log entry with a wax seal, not a plain number.
- **Do** draw maps as sea charts in the page's own SVG.
- **Do** stop every ambient animation under `prefers-reduced-motion`.

### Don't:
- **Don't** introduce cool colours, grey shadows or flat white cards.
- **Don't** set body text in Marck Script.
- **Don't** embed an interactive web map.
- **Don't** carry the planks, parchment, seals or these tokens onto another trip page or the home page.

## Additions, December 2026 polish

- **Place chip** (`.pin`): inline button, wax-red radial gradient, PT Serif 13px bold numeral in wax-lettering. Click or mouse hover lights every `.place[data-pin]` with the same key (gold ring pulse); in Telegram it also ticks `HapticFeedback.selectionChanged`.
- **Margin note** (`.note`): quill symbol `#nib` in sealing-wax, text in Marck Script 21px (19px on phones), chart-sea-ink, rotated -0.6deg. Done items are wrapped in `<s>`, struck in sealing-wax.
- **Sky line** (`.sky`): dusk symbol `#dusk` + "закат HH:MM" + drawn moon disc + phase word, Cormorant SC 15px. Values are baked from PyEphem for Coron (to 9 Jan) and El Nido (from 10 Jan); the page never reads the current date.
- **Mini-chart** (`.chart.mini`): shown only at <=900px, full entry width, cropped `viewBox` over the section chart, coastline via `<use href="#al|#bl|#el">`, hatch and vignette reused, pins with leader lines from the big chart, no turbulence filters.
- **Pin popover** (`.pop`): parchment card, Marck Script title, two 44px rows (Google Maps, Organic Maps via omaps.app ge0 link). Closes on Escape, outside click, resize, or scroll over 48px; Telegram opens links through `openLink`.
- **Old prints**: `calamianes-1734.webp` (Murillo Velarde, toned to log-ink on #f1dfb4, framed plate rotated 0.7deg under the route) and `barracuda-1801.webp` (Bloch, multiplied onto the parchment under the Coron charts).
- Weekday labels under seals are short (пн, вт, вс–пн); seal column 72px desktop, 62px phone; entry titles 24px on phones.
- **Chart relief** (`#<k>r` group per chart, reused by mini-charts via `<use>`): coastline from OSM coastline ways clipped and closed at the chart frame; contours (Coron 40–460 m, Busuanga 60–450 m, El Nido 60–480 m, route 100–500 m) in #4a2e12 at 0.55–0.75 opacity; hillshade `relief-<k>.webp` (NW light, ink #3c1f06 with alpha, half resolution) masked to OSM land. Coastline wobble filter is scale 2 so the real shoreline survives.
