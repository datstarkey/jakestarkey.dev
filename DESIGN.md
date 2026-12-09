---
name: jakestarkey.dev
description: A small-run risograph zine printed on black stock; pick a facet and the page prints in its ink.
colors:
  aqua: "#5ec8e5"
  sunflower: "#ffb511"
  coral: "#ff7477"
  stock: "#141312"
  rule: "#4a453e"
  paper: "#f2ede2"
  paper-2: "#bdb6aa"
  paper-3: "#8f887d"
typography:
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 6.6vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
    fontVariation: "'opsz' 96"
  headline:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.4vw, 4rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
    fontVariation: "'opsz' 72"
  title:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.3vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
    fontVariation: "'opsz' 72"
  lead:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.5vw, 1.3125rem)"
    fontWeight: 500
    lineHeight: 1.375
  body:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.375
  colophon:
    fontFamily: "Spline Sans Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.375
rounded:
  focus: "2px"
  button: "3px"
  dot: "9999px"
spacing:
  gutter-sm: "20px"
  gutter-md: "40px"
  gutter-lg: "56px"
  section: "96px"
  section-lg: "128px"
  measure: "1440px"
components:
  button-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.stock}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "0 24px"
    height: "52px"
  button-paper-hover:
    backgroundColor: "{colors.aqua}"
    textColor: "{colors.stock}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.button}"
    padding: "0 24px"
    height: "52px"
  ink-tab:
    backgroundColor: "transparent"
    textColor: "{colors.paper-2}"
    typography: "{typography.label}"
    padding: "0 16px"
    height: "48px"
  ink-tab-selected:
    backgroundColor: "{colors.aqua}"
    textColor: "{colors.stock}"
  back-cover:
    backgroundColor: "{colors.aqua}"
    textColor: "{colors.stock}"
    padding: "128px 56px"
---

# Design System: jakestarkey.dev

<!-- impeccable:design-map -->
Name: jakestarkey.dev
Colors: primary: aqua #5ec8e5; secondary: sunflower #ffb511; tertiary: coral #ff7477; neutral: stock #141312; neutral: rule #4a453e; neutral: paper #f2ede2; neutral: paper-2 #bdb6aa (+1 more in the sidecar)
Fonts: Bricolage Grotesque (display, headline, title, lead, body, label); Spline Sans Mono (colophon)
Spacing: gutter-sm 20px, gutter-md 40px, gutter-lg 56px, section 96px, section-lg 128px, measure 1440px
Radius: focus 2px, button 3px, dot 9999px
North Star: "The Night Press"
Rules:
- The One Drum Rule. Only the live ink prints in colour.
- The Screen-Back Rule. Content tied to a facet that is not live prints as a tint, `color-mix(in oklab, var(--ink) 28%, paper-3)`, not hidden and not greyed to stock.
- The Flood Owns The Region Rule. When ink prints a surface, it takes the whole region edge to edge (the back cover, the selected tab cell) with the `.flood` texture: ink mottle, paper knockouts and density drift over flat ink.
- The Colophon-Only Mono Rule. Spline Sans Mono sets colophon data and nothing else: no mono headings, buttons, tags or labels.
- The Sentence Case Rule. All type is sentence case with negative tracking at size; no uppercase tracked labels anywhere in the system.
- The One Axis Rule. Load and reveals print down one axis, top to bottom: white layer, ink pass, then text.
- The Paper Not Glass Rule. Depth is ink on paper.
Don't:
- Don't print two riso inks as colour on one surface; the inactive facets screen back, they do not print.
- Don't fade between states; use a print pass or an instant change.
- Don't add shadows, glass, glow, neon or terminal styling; this is ink on paper.
- Don't use mono outside the colophon or uppercase tracked labels anywhere.
- Don't reach for rounded cards, circle avatars or skill-card grids; content sits on the stock between rules.
- Don't bring back the retired machined-metal vocabulary (dials, aluminium plates, indicator lamps).
Do:
- Do route every ink colour through `--ink` so a facet switch re-inks the page in one move.
- Do make state changes print passes: off-register by a few px (9px/-5px for overprint, 6px/-3px for print-in), then spring or ease true on `cubic-bezier(0.34, 1.4, 0.5, 1)` or `cubic-bezier(0.16, 1, 0.3, 1)`.
- (+3 more)
Full: .impeccable/design-full.md (read a section when you need its detail)
