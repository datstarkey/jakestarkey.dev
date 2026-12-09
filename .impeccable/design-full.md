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

## Overview

**Creative North Star: "The Night Press"**

The page is a small-run risograph zine pulled on warm black stock. Text is opaque white ink; colour comes from three riso drums, one per facet of Jake (Architect, CTO, Operator), and only the live drum prints. When it prints, it owns whole regions: the halftone portrait and the back cover flood. Everything else stays in white ink and screened-back tints, so colour always means "this is the facet you are reading".

It is friendly, warm and a little techy without reaching for terminal or neon tropes. The printing metaphor runs through materials (paper tooth, ink mottle, halftone screens, registration marks, print rules, a colophon) and through motion: every state change is a print pass that lands slightly off-register and springs true, never a fade. Density is calm and editorial, with generous section spacing and one big flashy object, the live halftone portrait.

The retired "Machined Instrument" metal world (dial, aluminium, indicator lamp) is the confirmed anti-reference.

**Key Characteristics:**
- Warm black stock carrying one layer of paper tooth (fine warm fractal noise at 10% alpha); speckle and mottle belong to ink floods, not the stock.
- One live ink at a time, swapped by setting `data-lens` on `<html>`; every ink surface reads `--ink`.
- Bricolage Grotesque for everything people read; Spline Sans Mono only for colophon data.
- Square print geometry: hairline rules, square tab cells, 3px button corners, round dots only as bullets.
- Motion is mechanical registration (off-register, then snap), and reduced motion gets instant states.

## Colors

Warm black stock, three warm-ish white inks for text hierarchy, and three saturated riso inks of which exactly one is live.

### Primary
- **Riso Aqua** (aqua): the default live ink and the Architect facet. Prints the portrait's ink screen, the selected tab, readout headline, active stack rules and the back-cover flood.

### Secondary
- **Riso Sunflower** (sunflower): the CTO facet's ink. Same roles as Aqua when `data-lens="cto"`; never shown alongside another ink except as a tab-hover swatch.

### Tertiary
- **Riso Coral** (coral): the Operator facet's ink. Same roles when `data-lens="operator"`.

### Neutral
- **Night Stock** (stock): the page ground and the text colour on any ink flood. Also `theme-color`.
- **Press Rule** (rule): 1px print rules, tab-strip borders, inactive stack rules, scrollbar thumb.
- **White Ink** (paper): headings, primary body emphasis, the primary button fill.
- **Half-Tone White** (paper-2): running body copy, nav links, unselected tab labels, highlight dots.
- **Screen White** (paper-3): colophon labels, footer, outline-button stroke, unselected tab swatch.

### Named Rules
**The One Drum Rule.** Only the live ink prints in colour. `--ink` resolves to aqua, sunflower or coral from `:root[data-lens]`; components use `--ink` (`bg-ink`, `text-ink`, `.flood`), never a facet colour directly. The tab swatches are the single exception, because they preview the ink before it is picked.

**The Screen-Back Rule.** Content tied to a facet that is not live prints as a tint, `color-mix(in oklab, var(--ink) 28%, paper-3)`, not hidden and not greyed to stock. When its facet goes live it prints at full ink with a rule that draws in from the left.

**The Flood Owns The Region Rule.** When ink prints a surface, it takes the whole region edge to edge (the back cover, the selected tab cell) with the `.flood` texture: ink mottle, paper knockouts and density drift over flat ink. Text on a flood is stock, never white.

## Typography

**Display Font:** Bricolage Grotesque (variable, `opsz` and `wdth` axes; fallback ui-sans-serif, system-ui)
**Body Font:** Bricolage Grotesque
**Label/Mono Font:** Spline Sans Mono (colophon data only)

**Character:** One grotesque with visible ink traps does both the shouting and the reading, so the page feels hand-pulled but consistent. Large sizes run heavy and tight with the optical-size axis pushed up; the mono appears only where the zine lists its printing facts.

### Hierarchy
- **Display** (800, clamp(3.25rem, 6.6vw, 6rem), 0.92): the cover name and the back-cover "Let's talk." (there it scales on 8vw). Only two per page.
- **Headline** (700, clamp(2.25rem, 4.4vw, 4rem), 1.02): section heads, balanced, max 14 to 16ch.
- **Title** (700, clamp(1.5rem, 2.3vw, 2rem)): the facet readout line in live ink; the same headline cut sizes the back-cover contact values (clamp(1.375rem, 3vw, 2.5rem)).
- **Lead** (500, clamp(1.125rem, 1.5vw, 1.3125rem), snug): the role line under the name, max 40ch.
- **Body** (400, 1.125rem, 1.7): bio paragraphs in paper-2, max 62ch; secondary body runs 1.0625rem relaxed.
- **Label** (600, 0.9375rem): wordmark, nav, tabs, stack column heads at 1.0625rem.
- **Colophon** (mono 400, 0.875rem, snug): the spec values in the colophon list only.

### Named Rules
**The Colophon-Only Mono Rule.** Spline Sans Mono sets colophon data and nothing else: no mono headings, buttons, tags or labels.

**The Sentence Case Rule.** All type is sentence case with negative tracking at size; no uppercase tracked labels anywhere in the system.

## Layout

A 12-column grid inside a 1440px measure, with gutters of 20px (mobile), 40px (sm) and 56px (lg). Sections breathe at 96px vertical padding, 128px at lg. The cover is full-height on desktop: the portrait takes 5 columns edge to edge with no gutter and the copy takes 7, with the display name pulled 18% back over the portrait edge to overprint it. Below lg the portrait sits on top at 46svh (max 34rem), masked to fade in from the top under the header (which overlays it, inset 40px at the sides and 32px from the top), and everything else stacks.

Inner sections pair a 7-column reading column with a 4-column aside starting at column 9 (bio and colophon), or a 7/5 heading-and-note row above a full-width index. The stack index reflows 2, 3, then 6 columns (md, xl). The back cover is a full-bleed flood with the same inner measure.

**The One Axis Rule.** Load and reveals print down one axis, top to bottom: white layer, ink pass, then text. Do not introduce side-entering or staggered-grid reveals.

## Elevation & Depth

The system is flat. There are no box-shadows. Depth comes from print layering: the paper tooth on the stock, ink floods that sit "on" the paper with mottle and knockouts, the two-layer halftone (white highlight screen at 45°, ink screen at 15°), and overprint, where an ink copy of display text sits under the white ink and registers into place.

**The Paper Not Glass Rule.** Depth is ink on paper. No shadows, blur, glass, glow or gradients beyond the grain textures and the mobile portrait mask.

## Shapes

Print geometry is square. Rules are 1px hairlines (stack column rules are 4px round-ended bars); tab cells are square, bordered in 1.5px rule; the outline button stroke is 1.5px. Buttons carry a barely-softened 3px corner. Round geometry is reserved for dots: 6 to 8px bullets and "first choice" markers in ink. Registration marks (a 6-radius circle with a full crosshair, 16 to 20px) sit at the four corners of the cover and the back cover, in paper-2 on stock or 70% stock on a flood.

## Components

### Buttons
Hand-pulled and confident: a solid white-ink plate or a stroked outline.
- **Shape:** gently squared (3px), min height 52px, 24px horizontal padding, label-weight 1rem text, 10px icon gap.
- **Paper (primary):** white ink plate with stock text. On hover the plate becomes a live-ink flood.
- **Line (secondary):** transparent with a 1.5px paper-3 stroke and white text; on hover the stroke takes the live ink.
- **States:** press scales to 0.97 on the expo ease; a trailing arrow nudges 2px up-right on hover. Focus is the global 2px live-ink outline at 3px offset.

### Ink Tabs (signature)
The facet control: a three-cell strip, max 30rem, bordered in 1.5px rule with 1.5px dividers, each cell 48px high.
- **Unselected:** paper-2 label with an empty 14px square swatch in paper-3; on hover or focus the swatch fills with that tab's own ink.
- **Selected:** the cell floods with the live ink, label in stock, swatch filled stock.
- **Behaviour:** ARIA tablist with arrow, Home and End keys. Selecting sets `data-lens` on `<html>`, so the whole page re-inks. The readout below prints in with a top-down clip and a 6px off-register nudge.

### Halftone Portrait (signature)
A canvas two-layer halftone of the photo: white highlights on a 45° screen, live ink on a 15° screen, dot size driven by luminance with slight grain. On a facet change the ink layer sweeps on top to bottom (1100ms) off-register and settles true. The pointer swells dots under it like a loupe. Reduced motion draws final states instantly. A grayscale `<img>` is the no-canvas fallback.

### Colophon
A definition list with a 6.5rem label column (paper-3, 0.9375rem) and mono values in paper. Each row has a 1px top rule; rows tied to a facet re-ink their rule when that facet is live.

### Stack Index
Columns headed by a 4px rule bar and a label-weight title, items at 0.9375rem. Live-facet columns print title and rule in ink; others screen back to the tint. Preferred items carry an 8px ink dot and white text.

### Back Cover
A full-bleed ink flood with stock text, corner registration marks, a display headline, and a ruled contact list (rules at 25% stock). Each row is a label, a headline-cut value, and a 28px arrow that nudges up-right on hover. Selection inverts to stock ground with ink text.

### Navigation
A wordmark and a short anchor list in label type, paper-2, white and underlined on hover; on mobile only the external GitHub link stays visible. External links carry a small up-right arrow icon.

## Do's and Don'ts

### Do:
- **Do** route every ink colour through `--ink` so a facet switch re-inks the page in one move.
- **Do** make state changes print passes: off-register by a few px (9px/-5px for overprint, 6px/-3px for print-in), then spring or ease true on `cubic-bezier(0.34, 1.4, 0.5, 1)` or `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Do** set text on ink floods in stock, and draw focus rings in live ink (stock on a flood).
- **Do** keep reduced motion as instant final states, not shortened animations.
- **Do** use 1px print rules and registration marks as the structural ornaments.

### Don't:
- **Don't** print two riso inks as colour on one surface; the inactive facets screen back, they do not print.
- **Don't** fade between states; use a print pass or an instant change.
- **Don't** add shadows, glass, glow, neon or terminal styling; this is ink on paper.
- **Don't** use mono outside the colophon or uppercase tracked labels anywhere.
- **Don't** reach for rounded cards, circle avatars or skill-card grids; content sits on the stock between rules.
- **Don't** bring back the retired machined-metal vocabulary (dials, aluminium plates, indicator lamps).
