---
name: "January 2027, Coron — El Nido: the captain's cabin by lantern light"
description: The visual world of one trip page only, the January 2027 Coron — El Nido trip (index.html in this folder). Every trip in the journal owns its own world; never reuse these tokens on another trip or on the home page.
colors:
  sealing-wax: "#8e2416"
  seal-core: "#7a1c10"
  seal-rim: "#c0503a"
  wax-shadow: "#5c140a"
  lantern-gold: "#d9a441"
  rope-hemp: "#d4b072"
  parchment: "#e8d3a1"
  chart-paper: "#eee1c1"
  codex-paper: "#e2c993"
  slip-paper: "#e2cd9c"
  label-halo: "#efe2c2"
  log-ink: "#2a1a0c"
  faded-ink: "#5a3a16"
  candle-cream: "#f5e8c4"
  lead-cream: "#ecdcb6"
  wax-lettering: "#f5e0b0"
  night-hold: "#120904"
  cabin-dark: "#0c0502"
  table-wood: "#1d0f07"
  footer-ash: "#cbb88e"
typography:
  display:
    fontFamily: "Old Standard TT, PT Serif, Georgia, serif"
    fontSize: "clamp(44px, min(8.4vw, 12.5svh), 112px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.012em"
  headline:
    fontFamily: "Old Standard TT, PT Serif, Georgia, serif"
    fontSize: "clamp(34px, 5.2vw, 60px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Old Standard TT, PT Serif, Georgia, serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1.08
  body:
    fontFamily: "PT Serif, Georgia, serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Old Standard TT, PT Serif, Georgia, serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.16em"
  chart-title:
    fontFamily: "Old Standard TT, PT Serif, Georgia, serif"
    fontSize: "clamp(16px, 1.9vw, 22px)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.2em"
  caption:
    fontFamily: "Old Standard TT, PT Serif, Georgia, serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.2
  sky-line:
    fontFamily: "Old Standard TT, PT Serif, Georgia, serif"
    fontSize: "12.5px"
    fontWeight: 400
    letterSpacing: "0.1em"
  hand:
    fontFamily: "Marck Script, cursive"
    fontSize: "clamp(22px, 2.4vw, 26px)"
    fontWeight: 400
    lineHeight: 1.2
  hand-note:
    fontFamily: "Marck Script, cursive"
    fontSize: "21px"
    fontWeight: 400
    lineHeight: 1.3
rounded:
  sill: "2px"
  rope: "5px"
  round: "50%"
spacing:
  page-pad: "clamp(12px, 4vw, 48px)"
  wrap: "min(1100px, 100% - 2 * page-pad)"
  stage-block: "clamp(30px, 6vw, 70px)"
  spread-gap: "clamp(20px, 3vw, 40px)"
  entry-row: "22px"
  entry-gap: "14px"
  sticky-top: "72px"
components:
  button-primary:
    backgroundColor: "{colors.sealing-wax}"
    textColor: "{colors.candle-cream}"
    typography: "{typography.label}"
    padding: "13px 24px 12px"
  nav-bar:
    backgroundColor: "{colors.night-hold}"
    textColor: "{colors.parchment}"
    padding: "13px 8px 15px"
  sheet-slip:
    backgroundColor: "{colors.parchment}"
    textColor: "{colors.log-ink}"
    width: "min(720px, 100%)"
    padding: "26px clamp(16px, 4vw, 40px) 22px"
  sheet-log:
    backgroundColor: "{colors.parchment}"
    textColor: "{colors.log-ink}"
    padding: "clamp(22px, 3.4vw, 40px) clamp(16px, 3vw, 36px)"
  sheet-codex:
    backgroundColor: "{colors.codex-paper}"
    textColor: "{colors.log-ink}"
    width: "min(560px, 100%)"
    padding: "30px clamp(18px, 4vw, 44px) 26px"
  chart-sheet:
    backgroundColor: "{colors.chart-paper}"
    textColor: "{colors.log-ink}"
    padding: "clamp(12px, 2.2vw, 26px) clamp(12px, 2.2vw, 26px) 12px"
  date-seal:
    backgroundColor: "{colors.sealing-wax}"
    textColor: "{colors.wax-lettering}"
    size: "56px"
  pin-chip:
    backgroundColor: "{colors.sealing-wax}"
    textColor: "{colors.wax-lettering}"
    rounded: "{rounded.round}"
    height: "1.5em"
  paper-slip:
    backgroundColor: "{colors.slip-paper}"
    textColor: "{colors.faded-ink}"
    padding: "7px 14px 6px"
  pin-popover:
    backgroundColor: "{colors.parchment}"
    textColor: "{colors.log-ink}"
    width: "min(240px, 100vw - 24px)"
    padding: "12px 16px 6px"
---

# Design System: January 2027, Coron — El Nido

## Overview

**Creative North Star: "The Captain's Cabin by Lantern Light"**

The reader stands at night in a pirate captain's cabin. The cover is the cabin's stern window: mullioned wooden lights with a specular-lit frame, the real sunset photograph (hero.jpg, Huma island off Coron) showing through the glass, a black flag waving outside, twisted hemp ropes swagged under the ceiling beam, a hanging brass lantern that sways and flickers, and a sill with a handwritten paper slip «Mabuhay, капитан!». Below the window a plaque carries the h1 «Курс на Палаван», the lead and one wax-red button «Открыть карту». The cover casts a dark shadow onto the table below it.

Everything after the cover is the chart table. Its walnut is almost hidden under a dense, dimmed layer of old papers (re-inked fragments of the Murillo Velarde 1734 chart, letters, a ledger, Ship's Articles, a coastal profile of Coron), all under a dark lamp wash. The page's own content lies on top as lit parchment sheets with torn (deckle) edges and slight rotations: the route chart, the «Кодекс», the 1734 plate, the 1801 barracuda print, a second 1734 plate (north Palawan, square, max 540px) closing the El Nido harbour with paper-slip captions, and one log sheet per harbour (Корон, Эль-Нидо). Props lie between the sheets: compass, dividers, spyglass, inkwell with quill, coins, a book, a rope coil, and one photographic hourglass.

The charts are engravings rendered from real data (OSM coastlines, SRTM relief), not drawn polygons. Density is high and tactile; colour is only wood, paper, wax, brass and flame, with the photograph as the one cool window onto the sea.

**Key Characteristics:**
- Two scenes only: the cabin window (cover) and the paper-covered table (everything else).
- Our content is always a lit sheet on top; the desk papers underneath are always dimmed, decorative and aria-hidden.
- Charts are engraved rasters from real geodata, with an SVG overlay for neatline, rose, names, pins, course and galleon.
- Three voices of type: the press (Old Standard TT), the book (PT Serif), the hand (Marck Script).
- Warm light everywhere: shadows are near-black brown, highlights are lantern amber.

## Colors

A night palette of wood, paper, sealing wax and lantern brass; nothing cool except the photograph through the window.

### Primary
- **Sealing Wax** (sealing-wax): the one accent. h2 and log titles, the CTA, date seals, pin discs on charts, inline pin chips, course line, compass-rose hub, `.warn` border, focus outline, strike-through of done notes. Drawn wax always as a three-tone body: Seal Core (seal-core) centre, Seal Rim (seal-rim) embossed ring, Wax Shadow (wax-shadow) in the radial gradient's dark edge.

### Secondary
- **Lantern Gold** (lantern-gold): light, never fill. Nav hover, focus ring on dark ground and on lit chart pins, the ring around a lit pin, the gold hairline inside the button, selection tint (#d9a44170). Brass props use their own SVG gradients (#3e270a to #f6d98e), which sit in the same family.
- **Rope Hemp** (rope-hemp): the twisted rope band under the nav and the hemp gradient of every drawn rope (#3a250c to #ead09a).

### Neutral
- **Parchment** (parchment): base of log sheets, title slips and the pin popover, always multiplied with paper.webp and burned at the edges.
- **Chart Paper** (chart-paper): the paler sheet under engraved charts and mini-charts, so the ink reads.
- **Codex Paper** (codex-paper): the darker, older sheet of the «Кодекс».
- **Slip Paper** (slip-paper): small loose slips: chart hints, the 1734 caption; the sill tag uses a close sibling (#e6d2a2).
- **Label Halo** (label-halo): paint-order stroke behind every chart label and pin name, so names cut through hachures.
- **Log Ink** (log-ink): all reading text on paper, neatlines, rose, leads, spot dots.
- **Faded Ink** (faded-ink): secondary text on paper: hand subtitles, margin notes, captions, sky line, degree numbers, sea names.
- **Candle Cream** (candle-cream): text on the dark cabin: h1, CTA label. **Lead Cream** (lead-cream) for the cover lead. **Wax Lettering** (wax-lettering) for numbers pressed into wax.
- **Night Hold** (night-hold): nav bar (at 95% alpha), theme-color, footer credit strip. **Cabin Dark** (cabin-dark) for the cover's darkening washes and vignettes. **Table Wood** (table-wood): body fallback under table.webp.
- **Footer Ash** (footer-ash): footer text at 75% opacity on night.

### Named Rules
**The Lamp Light Rule.** No cool hue on the page except inside the photograph. Every shadow is a warm near-black (#000 or #0a0402 at alpha, #3c1d03 for paper-on-paper), every highlight is amber (#ffb866, #ffc062).

**The One Wax Rule.** Sealing Wax is the only saturated colour. If something is red, it is wax: a seal, a pin, a heading, the course.

## Typography

**Display Font:** Old Standard TT 400, 400 italic, 700 (with PT Serif, Georgia)
**Body Font:** PT Serif 400, 400 italic, 700 (with Georgia)
**Hand Font:** Marck Script 400 (with cursive)

All self-hosted woff2 in fonts/, Cyrillic and Latin subsets split by unicode-range, font-display swap; Old Standard 700 Cyrillic and PT Serif 400 Cyrillic are preloaded. IM Fell English appears only baked into the desk-paper raster d-articles.webp; it is not a web font and must not be added as one.

**Character:** Old Standard TT is the press: a 19th-century Didone-ish book face for anything set in metal (titles, numerals, chart names, labels). PT Serif is the book text. Marck Script is a human hand on the paper: subtitles, notes, captions, place names on charts.

### Hierarchy
- **Display** (700, clamp(44px, min(8.4vw, 12.5svh), 112px), 1.08, -0.012em): the h1 on the cover plaque only, in Candle Cream with a hard 2px dark drop and a 26px glow.
- **Headline** (700, clamp(34px, 5.2vw, 60px), 1.08): h2 on each section title slip, in Sealing Wax.
- **Title** (700, 26px; 23px at ≤560px): day titles in log entries, in Sealing Wax. Codex rule names at 21px/1.2 in Log Ink; roman numerals at 26px in Sealing Wax, upright.
- **Body** (400, 17px/1.55): all log text. Codex explanations and `.warn` at 15.5px.
- **Label** (700, 14px, 0.16em, uppercase): CTA and popover links (popover at 0.12em). Nav uses the same size at weight 400. Chart titles are labels at clamp(16px, 1.9vw, 22px) and 0.2em; the codex heading at 15px and 0.32em; the sky line at 12.5px, 400, 0.1em.
- **Caption** (400 italic, 15px/1.2): chart subtitles under the title.
- **Hand** (Marck Script 400): section subtitles clamp(22px, 2.4vw, 26px)/1.2; margin notes 21px/1.3 (19px at ≤560); print captions 21px (19px at ≤560); barracuda caption 19px; popover title 22px; sill tag clamp(19px, 2.2vw, 25px); weekday under a seal 16px (17px at ≤560).

### Chart labels (SVG user units, scale with the chart)
- Island names: Old Standard 700, 26px, 0.06em, upright, Log-Ink brown #3a240e on a 6px Label Halo; big names also letterspaced with literal spaces. Small islands 22px, 0.12em.
- Sea names: Old Standard 400 italic, 30px, 0.32em, Faded Ink (small: 24px, 0.14em, haloed).
- Degree numbers on the neatline: 400 italic 17px, Faded Ink, haloed in Chart Paper.
- Our place names: Marck Script 31px, haloed 7px; course notes («паромом, 10 января») Marck Script 30px in Sealing Wax.
- Pin numbers: PT Serif 700, 19px, #fff1d0 on the wax disc.

### Named Rules
**The Press, Book and Hand Rule.** Old Standard for what a press would set, PT Serif for what you read, Marck Script for what a hand would write. Never set log body text in Marck Script, never set a handwritten aside in Old Standard.

**The Counter-Scale Rule.** Chart labels live in the SVG's viewBox and shrink with the chart, so phones scale them up in user units. At ≤560px on all charts: pin names 40, island names 30, sea names 34, degree numbers 22, course notes 36. At ≤480px on the route chart only: island names 44 (0.02em), small islands 38, pin names 50, course notes 46, pin discs r=30 with 30px numbers, and the degree numbers and sea names are hidden.

## Layout

Phone first, one column up to 900px. The content column is `wrap`: min(1100px, 100% minus twice page-pad), page-pad clamp(12px, 4vw, 48px). A fixed nav bar (three anchors: Курс, Корон, Эль-Нидо) sits on top; scroll-padding-top is 56px.

- **Cover** (`.cabin`): min-height 100svh, column flex. Ceiling beam clamp(40px, 6vw, 58px) high, 46px below the top. The window is wrap-wide and clamp(220px, 40svh, 470px) tall; at ≤560px clamp(190px, 100svh − 470px, 470px); on tall tablets (561px+, aspect ≤ 4/5) clamp(300px, 100svh − 520px, 680px). The JS builds 3 lights of 3×3 panes with arched tops when the window is ≥620px wide, 1 light of 2×3 below. The sill is 40px wider than the window. The plaque fills the remaining height and centres h1, lead (max 36em) and the button.
- **Table** (`main.table`): three `stage` sections (#route, #coron, #elnido), padding-block clamp(30px, 6vw, 70px). Each opens with a centred title slip (max 720px), then:
  - #route: the big route chart (max 940px), the codex (max 560px, pulled up 10px under it), the 1734 print (max 660px; at ≤560px cropped to its left part, Busvagan to Linapacan, so the names read).
  - #coron and #elnido: a `spread` grid of two columns (0.94fr / 1.06fr, gap clamp(20px, 3vw, 40px)) above 900px: charts on the left (Корон: two charts stacked, then hint and barracuda; Эль-Нидо: one chart, sticky at top 72px), the log sheet on the right. At ≤900px one column, sticky off.
- **Log entry**: grid 72px seal / 42px icon / text, gap 14px, 22px row padding, 2px dashed rule (#5b3c1866) between entries. At ≤560px: 62px seal / text, icon hidden.
- **Mini-charts**: under 900px only, and only on entries where the crop shows the neighbourhood (5, 6, 7 January); they span the full entry width.
- **Desk layer**: 140 desk-paper sprites positioned by precomputed absolute coordinates (calc(50% + Npx), top in px) baked into the HTML; sprites marked `w` (wide margins) drop out at ≤900px. The layer is masked to fade over its last 420px.
- **Props**: absolutely placed relative to their stage. Spyglass, inkwell and the first compass hide at ≤1180px, the far compass at ≤1500px, the hourglass at ≤760px, dividers at ≤560px. The book and the El Nido coins sit at fixed offsets beside the 1100px column, so on phones they fall outside the clipped viewport; phones in practice keep only the footer still life (compass, rope coil, coins, spyglass).
- **Footer**: a still-life strip clamp(140px, 18vw, 220px) tall, then an 11px credit line on Night Hold.

Breakpoints: 1500, 1180, 900, 760, 620 (JS, window lights), 560, 480; plus the tall-tablet query.

## Elevation & Depth

Fully lit-object depth, no flat surfaces. Three planes: the wood, the dim desk papers (baked shadows inside the sprites, then a radial wash #1a0c0480 to #0c0502b8 over them), and our lit sheets on top with real drop shadows. Props cast directional drop-shadows offset down-right, as if the lantern hangs up-left.

### Shadow Vocabulary
- **Sheet on desk** (`box-shadow: 0 20px 30px -4px #000d, 0 4px 8px #0009` on an inset pseudo-element so the deckle clip does not cut it): every parchment sheet.
- **Paper burn** (`inset 0 0 60px #8a5a1c66, inset 0 0 12px #6a3e0c55`): the darkened edge of every sheet; lighter on chart sheets (`inset 0 0 40px #8a5a1c40, inset 0 0 6px #6a3e0c33`).
- **Loose slip** (`0 6px 10px -2px #000c, inset 0 0 14px #8a5a1c44`): hint slips and print captions; sill tag `0 6px 9px -2px #000d, inset 0 0 12px #8a5a1c55`.
- **Drawn prop** (`filter: drop-shadow(5px 9px 6px #000a) drop-shadow(1px 2px 1px #0009)`).
- **Photo prop** (`filter: drop-shadow(7px 12px 7px #000a) drop-shadow(1px 2px 1px #0008)`).
- **Wax** (`filter: drop-shadow(0 3px 3px #3c1d0388)`): date seals and the codex seal.
- **Print mount** (`0 0 0 7px #e6d3a8, 0 0 0 8px #6a4a2266, 0 18px 28px #000c`): the 1734 plate.
- **Popover** (`0 14px 26px #000b, inset 0 0 24px #7a4a1455`).
- **Cabin timber**: beam `0 10px 18px #000c, inset 0 -2px 0 #0008`; sill `0 12px 16px #000d, inset 0 -3px 0 #0009`; window frame `drop-shadow(0 6px 7px #000b)`; nav rope `0 3px 6px #0009`.
- **Cover onto table**: a 90px gradient #000d to transparent at the top of the table.

### Named Rules
**The Lit Plan Rule.** Our sheets are the only lit things on the table. Desk papers stay under the dark wash; never raise them, never make them readable content.

## Shapes

No rounded UI. Sheets are rectangles with a torn deckle edge: a seeded random clip-path polygon (40 steps a side, 0–5px inset), computed once in JS. Every sheet sits slightly rotated (between −1.6° and +0.8°). Wax seals are an irregular blob path with an embossed inner ring, rotated differently per entry (97°, 211°). Pins and chips are circles. Radius appears only on timber details: sill 2px, rope band 5px. Charts are framed by a triple neatline (3px, then two 1.2px rules) with alternating degree bars.

## Components

### Buttons
Wax-seal button: radial wax gradient (#b23a24 to Sealing Wax to Wax Shadow), Candle Cream label, 1px gold border at 67% alpha, an inset 3px seal-core ring and 1px gold inner hairline. Hover lifts 2px and brightens to 1.15 over .2s cubic-bezier(.2,.7,.2,1); focus ring in Lantern Gold. There is one button on the page.

### Navigation
A Night Hold bar fixed to the top, three uppercase Old Standard anchors at 0.16em spaced clamp(18px, 5vw, 52px), with a twisted rope band (9px, repeating 115° hemp gradient) hanging under it. Hover turns gold.

### Stern Window (signature, cover)
Photo inside a 3px inset view, a JS-built SVG frame of walnut (table.webp rotated 90°, darkened) with mullions and arched top panes, lit by an feSpecularLighting point light positioned at the lantern. A diagonal glass glint and a radial amber spot at the lamp's x sit over the photo. Before the JS runs the window shows a 16px dark outline as a fallback. Black flag drawn on a canvas inside the view (skull and crossed bones in bone #e8dcbd on #141110 cloth, ragged fly edge, two holes), waving in 2px strips with shading by fold. Ropes: twisted-strand SVG along sagged curves with knots, one hanging end at the right jamb. Lantern: brass SVG on a chain, with a glowing flame; a screen-blended light pool (#ffc062 to transparent) flickers over the scene. Sill tag: Marck Script on a slip, rotated −3°.

### Parchment Sheet (signature)
paper.webp multiplied onto Parchment, two faint foxing stains, edge burn, deckle clip, sheet shadow. Variants by paper token: log and slip (parchment), chart (chart-paper), codex (codex-paper), barracuda (#e5d2a4).

### Title Slip
Centred h2 in Sealing Wax, an ink rule ornament (two lines and three diamonds, 300×16), a Marck Script subtitle in Faded Ink.

### Codex
«Кодекс» heading in spaced caps, rules as a list with upright roman numerals in wax, bold rule names and explanations; a wax seal hangs off the bottom right corner.

### Sea Chart (signature)
Chart sheet → plate (aspect ratio from the raster, hairline mount) → engraved raster multiplied onto the paper → SVG overlay: triple neatline with degree bars and italic degree numbers, compass rose (ink rings, ticks, fleur, wax hub), island and sea names, our pins. A pin is a wax disc with a cream 3px stroke and number, an ink lead to an ink spot at the true location, a Marck Script name, and a large transparent hit circle (r 50). Hover turns the name wax; focus and the lit state put a gold stroke on the disc; lit pins ping (scale 1.35, .7s, twice). The route chart adds a dashed wax course over a cream wake, a Marck Script course note, and the 1734 galleon cut-out that sails along it with scroll. Under the plate, the caption row: spaced-caps title, italic subtitle, and a scale bar (alternating ink and empty bars, Old Standard numbers, italic unit) aligned right; at ≤480px the scale bar stays beside the title (84px wide), the title may wrap.

### Mini-Chart
A cropped window into the same chart raster (background-position and size from the pin box), framed as a small loose sheet rotated ±0.5°, with Marck Script town names; phones only, only where context reads.

### Log Entry with Date Seal
Wax seal (56px) with the day number (Old Standard 700, 18px, Wax Lettering) and weekday in Marck Script below; a line icon (42px, 2.6px ink stroke, hidden on phones); title, body, inline pin chips, margin notes, sky line.

### Pin Chip
Inline wax disc 1.5em in the text, PT Serif 700 13px number, enlarged invisible hit area. Hover lifts and scales 1.08. Hovering with a mouse or tapping lights the same pin on every chart for 2.4s; it does not open the popover.

### Margin Note
A quill nib icon in wax and a Marck Script line in Faded Ink, rotated −0.6°; done items struck through with a 2px wax line.

### Sky Line
Small spaced caps in Faded Ink: a sunset glyph and the time, a dot, a drawn moon phase (dark #4a2e12, lit #fff3d6, faded-ink rim) and its name. Values are precomputed for the trip's dates.

### Pin Popover
A parchment slip (max 240px) under or above the tapped disc, Marck Script place name in wax, then two 44px-high links «Google Maps» and «Organic Maps» in spaced caps with dashed separators. Unrolls in .22s; closes on outside tap, Escape (focus returns to the pin), scroll beyond 48px or resize. In Telegram links open through `Telegram.WebApp.openLink`.

### Props
Drawn SVG symbols with brass, leather and feather gradients: dividers, spyglass, compass, inkwell with quill, coin, book; a twisted-rope coil built by the rope code. One photographic prop, the hourglass (p-hourglass.webp, generated in Nano Banana on chroma green #00B140 and keyed). The mix is transitional: drawn props are to be replaced one at a time by photographic ones made the same way (top-down flat lay, warm light from the upper left, uniform green ground, keyed to transparency), each with its provenance sidecar.

### Motion
- Lantern sways ±2.6° over 6s; flame scales and skews over 1.7s alternate; the light pool flickers in opacity steps over 3.1s.
- Flag waves on canvas via requestAnimationFrame, only while the window is on screen.
- The route course's dashes march (1.6s linear); the galleon rocks ±3° over 3.4s and eases (0.12 per frame) to a position along the course derived from the chart's scroll position, flipping to face its heading. Course and rocking pause when the chart is off screen.
- Pin ping .7s, popover unroll .22s, button .2s, pin chip .15s, all on cubic-bezier(.2,.7,.2,1) where eased.
- Haptics: `HapticFeedback.selectionChanged()` on pin chip taps and chart pin taps, only inside Telegram (initData present).
- `prefers-reduced-motion: reduce`: every CSS animation and transition is off and smooth scrolling is off; the flag is painted once, still; the galleon still follows scroll but snaps to its position instead of easing.

## Do's and Don'ts

### Do:
- **Do** keep reading text on a lit parchment sheet in Log Ink, with Sealing Wax for headings and Faded Ink for hand and secondary text.
- **Do** render charts as engravings from real data: OSM `natural=coastline` and SRTM relief through the engrave script, multiplied onto Chart Paper, with labels, pins, rose and neatline in the SVG overlay.
- **Do** counter-scale chart labels on phones (≤560px and, for the route chart, ≤480px) so every name reads at 320px.
- **Do** give mini-charts only to entries whose crop shows the surrounding islands and coast.
- **Do** date each log entry with a wax seal; mark places in text with a wax pin chip that lights the same pin on the charts.
- **Do** open places from chart pins in a parchment popover offering Google Maps and Organic Maps.
- **Do** take old imagery only from the public domain (Murillo Velarde 1734, Bloch 1801), toned, credited in the footer, with a provenance sidecar beside the file.
- **Do** make new props photographic: one object, generated on a uniform chroma green ground, keyed, lit from the upper left, with a `.json` provenance sidecar.
- **Do** keep the desk dense: almost no bare wood between sheets, all desk papers under the dark wash and aria-hidden.
- **Do** stop all ambient motion under `prefers-reduced-motion`.
- **Do** keep the Telegram WebApp hooks: ready, expand, disable vertical swipes, BackButton to `../`, openLink for outbound links, haptic tick on pins.

### Don't:
- **Don't** draw islands as flat filled polygons, and don't embed an interactive web map.
- **Don't** show a mini-chart of an island cut off from its surroundings.
- **Don't** add date-driven UI (today markers, countdowns), offline mode, live weather or money blocks.
- **Don't** add places, activities or details that did not happen; every pin and name is real.
- **Don't** introduce a cool colour, grey shadow, flat white card or rounded UI panel.
- **Don't** set body text in Marck Script, and don't load IM Fell as a web font.
- **Don't** make the desk papers readable or lift them above our sheets.
- **Don't** carry the cabin, the parchment sheets, the wax, these charts or these tokens onto another trip page or the home page.
