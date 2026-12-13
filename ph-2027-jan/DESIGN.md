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

<!-- impeccable:design-map -->
Name: January 2027, Coron — El Nido: captain's log by lantern light
Colors: primary: sealing-wax #8e2416; secondary: lantern-gold #d9a441; neutral: parchment #ead7a8; neutral: log-ink #2a1a0c; neutral: deck-plank #24140a; neutral: night-hold #120904 (+6 more in the sidecar)
Fonts: Cormorant SC (display, headline, title, label); PT Serif (body); Marck Script (script)
Spacing: page-pad clamp(14px, 4vw, 48px), scroll-pad-block clamp(34px, 5vw, 64px), scroll-pad-inline clamp(18px, 4.5vw, 60px), entry-row 22px, container 1180px
Radius: mast 4px, rope 5px, round 50%
North Star: "Captain's log by lantern light"
Rules:
- The Candlelight Rule. No cool hues anywhere except the photograph itself; every colour is wood, paper, wax or flame.
- The Hand and the Press Rule. Script is for what a hand would write (asides, names on a chart); small caps for what a press would set (titles, numerals).
Elevation:
- Pinned scroll: 0 18px 28px #000a
- Chart on parchment: 0 10px 26px #3c1d0388
- Wax seal: filter: drop-shadow(0 3px 3px #3c1d0388)
- Rope: 0 3px 6px #0009
Don't:
- Don't introduce cool colours, grey shadows or flat white cards.
- Don't set body text in Marck Script.
- Don't embed an interactive web map.
- Don't carry the planks, parchment, seals or these tokens onto another trip page or the home page.
Do:
- Do put all reading text on Parchment (#ead7a8) in Log Ink (#2a1a0c).
- Do date each log entry with a wax seal, not a plain number.
- Do draw maps as sea charts in the page's own SVG.
- Do take coastlines from OSM `natural=coastline` at full detail and relief from SRTM (Terrarium tiles): ink contours plus a soft hillshade on land only; each chart keeps its pin-fitted equirectangular projection.
- Do stop every ambient animation under `prefers-reduced-motion`.
- Do mark places in log text with a wax-red number chip that lights the same pin on every chart.
- Do write to-dos as margin notes: Marck Script in chart-sea-ink behind a quill; strike them through (`<s>`) when done.
- Do close each day with a sky line: sunset and moon phase, precomputed for the trip's dates, never from today's date.
- Do give each day a cropped mini-chart under 900px, reusing the big chart's coastline by `<use>`, without its noise filters.
- Do take old prints (1734 Murillo Velarde map, 1801 Bloch engraving) only from public domain, toned to log-ink, credited in the footer.
- Do offer Google Maps and Organic Maps from a pin, in a small parchment popover.
Full: .impeccable/design-full.md (read a section when you need its detail)
