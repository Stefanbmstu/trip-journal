---
name: "Spring 2026, Philippines: boarding passes in flag livery"
description: The visual world of one trip page only, the spring 2026 Philippines trip (index.html in this folder). Every trip in the journal owns its own world; never reuse these tokens on another trip.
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
    fontSize: "clamp(34px, 11.6vw, 96px)"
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

# Design System: Spring 2026, Philippines

<!-- impeccable:design-map -->
Name: Spring 2026, Philippines: boarding passes in flag livery
Colors: primary: flag-blue #0038a8; secondary: flag-red #ce1126; tertiary: sun-yellow #fcd116; neutral: ticket-paper #f7f8fc; primary: blue-deep #002c86; primary: blue-night #061e5c (+12 more in the sidecar)
Fonts: Unbounded (display); Fira Sans Extra Condensed (headline, label, stamp); Golos Text (title, body)
Spacing: pass-inset 22px, pass-inset-mobile 18px, field-row 12px, field-col 18px, pass-gap 22px, pass-gap-desktop 28px, stub-width 120px, stub-height-mobile 128px
Radius: livery 2px, focus 4px, tag 6px, chip 8px, stamp 10px, pass 16px, pill 999px
North Star: "Boarding passes in Philippine flag livery"
Rules:
- The Flag-Only Palette Rule. Every hue on the page comes from the Philippine flag (blue, red, white, sun yellow) or is a tonal step of one; photographs keep their natural colour.
- The Sun Means Live Rule. Sun yellow on the route marks the present: the active stop, the live arc, the moving marker.
- The Code Is the Headline Rule. On a leg pass the largest type is always the pair of three-letter codes, departure in Ink and arrival in Flag Blue.
- The One Paper Layer Rule. Passes and the photo stubs tucked behind them are the only raised surfaces, under the same shadow.
Elevation:
- Ticket on table: filter: drop-shadow(0 14px 22px rgba(0,12,50,.38))
- Printer slot: inset 0 3px 6px rgba(0,0,0,.55), 0 1px 0 rgba(255,255,255,.25)
- Livery hairline: 0 0 0 1px #d5dbea, 0 1px 2px rgba(10,22,54,.12)
Don't:
- Don't fall back to a vertical timeline of rounded cards with coloured dots, or embed a Google map.
- Don't add stand-in or generated photographs, loose photo blocks outside the ticket forms, or a gallery grid; no recognisable faces of other people, no metadata in the files.
- Don't add another raised surface or any shadow beyond the one ticket drop shadow and the slot well.
- Don't lighten field labels below #5a6690 on stub paper.
- Don't use the chart label colours (#7388c2, #a9bcf0) outside map annotation; both are under 4.5:1 on their grounds.
- Don't carry these tokens, the livery, or the boarding-pass form onto another trip page or the home page.
Do:
- Do use only the owner's real photographs and video frames, and give each one a job in the ticket world: a cut-out landscape whose sky is the page's blue (the hero bay and the full-width El Nido beach between the PPS and ENI passes, the next pass's photo stubs standing on its sand), one torn-off panorama strip with its natural sky, perforated top and bottom and slipped under the pass (Tops Lookout over Cebu only: the whole width of the photo with the square; on wide screens it runs off the right edge), one sunset at the end whose sky melts into the blue under the farewell pass and whose shore sinks into the footer, a cut-out standing on a pass edge (the pagoda only), photo stubs tucked under a pass and fanned out above or below it (portrait, or landscape when the shot is wide; never printed inside the pass), one photograph through three cabin windows on flight legs. Pick the most beautiful frame, not a passing one: sky, horizon, boats, the whole view, taken from the original clip; never another author's footage (the drone and underwater shots in the film are from someone else's video); every photograph opens in the swipeable viewer.
- Do leave a stop without pictures when there are none from it (Manila, Boracay).
- Do keep every hue on the page within the flag: #0038a8 family, #ce1126 / #b80e20, #fcd116, paper and ink.
- Do give every pass the livery header: flag block plus the 50/50 blue/red 3px rule.
- Do set codes in Fira Sans Extra Condensed 800 and labels in its 600 at 12px/0.1em uppercase in Ink Label.
- (+3 more)
Language switch: two split-flap tiles of a departures board (RU, EN) in blue-night housing, the lit tile in ticket paper; top right of the hero, and the same board again in the footer beside All trips and Share. Codes, labels and city names flip letter by letter, reading text fades in; each line keeps its width while it flips.
Map: index.html
Map: DESIGN.md
Full: .impeccable/design-full.md (read a section when you need its detail)
