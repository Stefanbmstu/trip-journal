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
  parchment: "#e3c690"
  chart-paper: "#f4e9cf"
  codex-paper: "#e2c993"
  slip-paper: "#e2cd9c"
  label-halo: "#efe2c2"
  log-ink: "#2a1a0c"
  faded-ink: "#4a2e12"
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
    backgroundColor: "linear-gradient brass #e6c06a → #a6752a"
    textColor: "#2e1c06"
    typography: "{typography.label}"
    padding: "15px 34px 14px"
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

<!-- impeccable:design-map -->
Name: January 2027, Coron — El Nido: the captain's cabin by lantern light
Colors: primary: sealing-wax #8e2416; secondary: lantern-gold #d9a441; neutral: parchment #e3c690 (coffee); neutral: chart-paper #f4e9cf; neutral: log-ink #2a1a0c; neutral: faded-ink #4a2e12; neutral: night-hold #120904 (+13 more in the sidecar)
Fonts: Old Standard TT 400/400i/700 (display, headline, title, label, chart-title, caption, sky-line, chart names); PT Serif 400/400i/700 (body, pin numbers); Marck Script (hand, hand-note, chart pin names). Self-hosted in fonts/. IM Fell only baked into d-articles.webp, never a web font.
Spacing: page-pad clamp(12px, 4vw, 48px), wrap min(1100px, 100% − 2·pad), stage-block clamp(30px, 6vw, 70px), spread-gap clamp(20px, 3vw, 40px), entry-row 22px, entry-gap 14px, sticky-top 72px
Radius: none on UI; rope 5px, round 50% (seals, pins)
Breakpoints: 1500, 1180, 900 (one column, mini-charts on), 760, 560 (phone type, chart counter-scale), 480 (route chart counter-scale, caption stacks)
North Star: "The Captain's Cabin by Lantern Light"
Scenes:
- Cover: full-bleed sunset hero.webp over Huma island, drifting fog, ratlines and a mast on both edges, canvas Jolly Roger of shaded cloth waving on the left mast, brass lantern on a chain with flickering flame and halo, balustrade rail along the bottom; gold hand line «Mabuhay, капитан!», h1 «Курс на Палаван», lead, wax button «Открыть карту». Bright and saturated on purpose: the cover is the open deck, the rest of the page is the table.
- Table: walnut under 140 dimmed desk-paper sprites (d-*.webp: 1734 chart fragments, letters, ledger, Articles, Coron profile) at baked positions, under a dark wash; our lit parchment sheets on top (route chart, «Кодекс», 1734 print, barracuda 1801, harbour logs); drawn SVG props plus one photo prop (hourglass).
- Charts: engraved rasters chart-{r,a,b,e}.webp from OSM coastline + SRTM, hand-coloured (turquoise sea wash deepening to the coast, blue water lines, ochre lowland turning olive on relief), SVG overlay with triple neatline, degree bars, rose, names, wax pins with leads, wax course and the hand-coloured 1734 galleon sailing with scroll; caption row under the plate with title, italic subtitle, scale bar.
Rules:
- The Lamp Light Rule. No cool hue in the UI; the only cool hues are the photograph and the hand-colour sea wash on the charts. Shadows warm near-black, highlights amber.
- The One Wax Rule. Sealing Wax is the only saturated colour: seals, pins, headings, course. The cover button is a brass plaque with engraved text and two rivets, in pair with the lantern.
- The Press, Book and Hand Rule. Old Standard for set type, PT Serif for reading, Marck Script for what a hand writes.
- The Counter-Scale Rule. Chart labels scale up in SVG units on phones: ≤560px all charts (names 40, islands 30, seas 34, degrees 22, notes 36); ≤480px route chart (islands 44/38, names 50, notes 46, discs r30, degrees and seas hidden).
- The Lit Plan Rule. Only our sheets are lit; desk papers stay dim, aria-hidden, never content.
Elevation:
- Sheet on desk: 0 20px 30px -4px #000d, 0 4px 8px #0009 (+ edge burn inset 0 0 50px #6a3e1466, coffee paper with two seeded mug rings per sheet)
- Loose slip: 0 6px 10px -2px #000c, inset 0 0 14px #8a5a1c44
- Drawn prop: drop-shadow(5px 9px 6px #000a) drop-shadow(1px 2px 1px #0009); photo prop drop-shadow(7px 12px 7px #000a)
- Wax: drop-shadow(0 3px 3px #3c1d0388); popover 0 14px 26px #000b
Shapes: deckle-edged sheets (seeded clip-path, 0–5px), each rotated −1.6° to +0.8°; wax seals are one photographic seal (assets/desk/wax-seal.webp, Nano Banana on chroma green, keyed) as a background, tilted 0/−14/11°, with a gilt number counter-rotated upright; triple neatline on charts.
Motion: cover rise 1.1s, lantern swing 5.5s, flame and halo glow, fog drift 22s, canvas flag only while visible; course dashes 1.6s, galleon rock 3.4s and scroll-linked sailing (paused off screen); pin ping .7s ×2 (mouse hover lights a pin only on real pointer movement, never from scrolling); popover unroll .22s; haptic selectionChanged in Telegram. Reduced motion: all CSS animation and transitions off, smooth scroll off, galleon snaps to its scroll position.
Props: drawn (compass, dividers, spyglass, inkwell with quill, coins, book, rope coil) are transitional; direction is photographic props made in Nano Banana one at a time on chroma green #00B140, keyed, lit from upper left, each with a .json provenance sidecar.
Don't:
- Don't draw islands as flat polygons or embed an interactive web map; don't crop a mini-chart without the island's surroundings.
- Don't add date-driven UI, offline mode, live weather or money blocks.
- Don't add places or details that did not happen.
- Don't introduce cool colours outside the chart sea wash, grey shadows, flat white cards or rounded UI panels.
- Don't set body text in Marck Script or load IM Fell as a web font.
- Don't carry the cover, sheets, wax, charts or these tokens onto another trip page or the home page.
Do:
- Do keep reading text on lit parchment in Log Ink; headings in Sealing Wax; hand text in Faded Ink.
- Do render charts from OSM + SRTM via the engrave script, multiplied onto Chart Paper; pins open Google Maps or Organic Maps in a parchment popover.
- Do date entries with wax seals and mark places with wax pin chips that light the chart pins.
- Do give mini-charts (≤900px) only to entries whose crop shows the neighbourhood (5, 6, 7 January). A mini-chart is a window onto its big chart: same coloured engraving, same overlay (names, islands, rose) minus the frame, double neatline, chart paper with deckle; labels scale by --k = crop width / chart width.
- Do keep the footer light: compass, two coins and one line of credits (CC BY-SA photo and OSM are required, the rest public domain).
- Do keep the desk dense with almost no bare wood; old imagery public-domain, toned, credited, with sidecars.
- Do stop ambient motion under prefers-reduced-motion and keep the Telegram WebApp hooks (ready, expand, BackButton to ../, openLink, haptics).
Files: assets/cover (hero.webp, lantern, flag, mast-top/shaft, rig, rail), assets/texture (paper, table, rope), assets/charts (chart-r/a/b/e, galleon), assets/prints (1734, 1801), assets/desk (d-*, p-hourglass, compass, spyglass, inkwell, dividers, coin, logbook, wax-seal), assets/fonts; each image has a .webp.json provenance sidecar beside it.
Nano Banana props: lantern, flag cloth, mast, rigging, rail, rope, seal and every desk object (compass, spyglass, inkwell, dividers, coins, logbook) are photos generated on chroma green and keyed out; the flame, halo and flag wave stay live. Paper stays the old fibre texture: a generated parchment tile read as an obvious repeat and was rejected.
Language switch: a silver peso at the right end of the nav bar, RU struck on one face and EN on the other (desk/peso-ru.webp, peso-en.webp, Nano Banana). Plain silver, never gilded or lettered in CSS. It turns over with a visible edge and a glint, the lantern flares, and the words on screen smoulder out one by one like embers while the new ones cool from ember to ink; line widths never move, chart labels only fade.
Map: index.html
Map: DESIGN.md
Full: .impeccable/design-full.md (read a section when you need its detail)
