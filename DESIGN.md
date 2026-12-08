---
name: jakestarkey.dev
description: One machined black instrument; turn the dial to read Jake Starkey as architect, CTO or operator.
colors:
  void: "#050506"
  metal: "#0b0b0c"
  plate: "#131315"
  groove: "#1c1c1f"
  edge: "#2a2a2e"
  label: "#8c8c92"
  ink-2: "#b6b6bb"
  alu: "#d6d6d9"
  ink: "#e8e8ea"
  lamp: "#ff5a1f"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3rem, 7.2vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  output:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 2.6vw, 2rem)"
    fontWeight: 600
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 125"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 125"
  lede:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.4vw, 1.25rem)"
    fontWeight: 500
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.75
  body-sm:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.375
  key:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.14em"
    fontVariation: "'wdth' 125"
  label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    letterSpacing: "0.16em"
    fontVariation: "'wdth' 125"
  data:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.375
rounded:
  plate-sm: "6px"
  readout: "10px"
  plate: "12px"
  chassis: "16px"
  round: "9999px"
spacing:
  gutter-sm: "20px"
  gutter-md: "40px"
  gutter-lg: "56px"
  rail-gap: "48px"
  rail: "160px"
  section: "96px"
  section-lg: "128px"
  container: "1440px"
components:
  key:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    typography: "{typography.key}"
    rounded: "{rounded.plate-sm}"
    padding: "0 22px"
    height: "48px"
  key-alu:
    backgroundColor: "{colors.alu}"
    textColor: "{colors.metal}"
    typography: "{typography.key}"
    rounded: "{rounded.plate-sm}"
    padding: "0 22px"
    height: "48px"
  lamp:
    backgroundColor: "{colors.groove}"
    rounded: "{rounded.round}"
    size: "6px"
  lamp-on:
    backgroundColor: "{colors.lamp}"
    rounded: "{rounded.round}"
    size: "6px"
  spec-plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plate}"
    padding: "28px 32px 24px"
  channel-plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.label}"
    typography: "{typography.label}"
    rounded: "{rounded.plate-sm}"
    padding: "12px 14px"
    height: "64px"
  readout:
    backgroundColor: "{colors.void}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.readout}"
    padding: "20px 24px 22px"
    width: "416px"
  detent:
    textColor: "{colors.label}"
    typography: "{typography.label}"
    padding: "0 8px"
    height: "44px"
  detent-active:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  station-link:
    textColor: "{colors.label}"
    typography: "{typography.label}"
  station-link-active:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
---

# Design System: jakestarkey.dev

## Overview

**Creative North Star: "The Machined Instrument"**

The whole page is one object: a slab of bead-blasted black anodised aluminium, milled, fastened at the corners and lit by a single indicator lamp. Nothing floats above it. Sections are stations cut into the same chassis, separated by milled grooves, labelled on a strict left margin rail. Depth comes from the metal itself: inset recesses, 1px chamfer highlights along top edges, and a soft pointer-following sheen across the surface.

Hierarchy is carried by scale contrast in one expanded grotesk, not by boxes. Display type is huge, extra-bold and widened to 125%; labels are tiny, widened, tracked and "laser-etched" in a mid grey. Between them sits plain, readable body copy. Data sits in Martian Mono on the spec plate. The one colour is the indicator orange, and it only ever marks what is live right now.

The signature is the knurled dial: dragging, arrow keys or a click on a detent springs it into ARCHITECT, CTO or OPERATOR, and the lens it selects lights the matching spec rows and stack channels across the page. The page refuses the dark-dev-portfolio template of terminal snippets, neon accents and skill-card grids.

**Key Characteristics:**
- Total material coverage: every surface is metal (chassis, plate, recess), never flat colour.
- Near-neutral blacks with no blue cast.
- One expanded grotesk at extreme scale contrast; hierarchy without cards.
- A single orange lamp that lights only the live element.
- Physical controls: push-keys that depress 1px, a sprung dial, lamps that glow.
- Motion as power-on and mechanism: etch, boot, sweep, spring, reveal.

## Colors

A graphite ramp of neutral, very slightly warm-free blacks and greys, plus one indicator orange.

### Primary
- **Indicator Orange** (lamp): the lit state only. Active lamps (current dial detent, current station, lens-matched spec rows and channels, hovered key and contact row), the dial pointer bead, the focus ring, text selection and the caret. Always paired with its glow when lit.

### Secondary
- **Raw Aluminium** (alu): the unanodised metal. The primary key's face and the "preferred" dot in the stack strip. It reads as material, not as an accent colour.

### Neutral
- **Void** (void): page ground outside the chassis, recess floors, the dial bezel, fastener rims.
- **Anodised Black** (metal): the chassis face and the text colour on the aluminium key.
- **Plate Black** (plate): fastened nameplates (spec plate, channel plates) and the black key face.
- **Milled Groove** (groove): unlit lamps and fastener heads.
- **Chamfer Edge** (edge): 1px key outlines, unlit list dots, the scrollbar thumb.
- **Etch Grey** (label): etched labels, detents, rail links, non-preferred stack items, arrow icons at rest.
- **Soft Ink** (ink-2): body copy and readout lines.
- **Ink** (ink): display and headline type, emphasised words, active labels.

### Named Rules
**The One Lamp Rule.** Indicator Orange appears only on the element that is live: selected, current, matched by the active lens, hovered or focused. It is never decoration, never a heading colour, never a background fill.

**The Neutral Black Rule.** Blacks stay neutral (hue-free greys around #050506 to #2a2a2e). No blue-black, no navy.

## Typography

**Display Font:** Archivo, variable, width axis at 125 (with ui-sans-serif, system-ui)
**Body Font:** Archivo at normal width (same family)
**Label/Mono Font:** Martian Mono (with ui-monospace), for spec values only

**Character:** One grotesk stretched two ways: widened and extra-bold for the engraved display, widened, tiny and tracked for etched labels, normal width for reading. Mono is reserved for machine data.

### Hierarchy
- **Display** (800, clamp(3rem, 7.2vw, 6rem), 0.9 to 0.92, uppercase, wdth 125): the name in the hero and the contact call, which echoes it as the close. Two per page; the only uppercase headings.
- **Headline** (700, clamp(2rem, 3.6vw, 3.25rem), 1.05, mixed case, wdth 125, balanced, 16ch to 18ch): one per middle station (profile, systems).
- **Output** (600, clamp(1.125rem, 2.6vw, 2rem), wdth 125): contact output values.
- **Title** (700, 1.125rem, 1.25, wdth 125, balanced): the readout headline.
- **Lede** (500, clamp(1.0625rem, 1.4vw, 1.25rem)): the one-line role under the name.
- **Body** (400, 1.0625rem, 1.7 to 1.75): prose, capped at 48ch to 62ch.
- **Body small** (400, 0.9375rem): stack items and station notes. Readout lines run at 0.875rem/1.5.
- **Key** (600, 0.75rem, 0.14em, uppercase, wdth 125): push-key legends.
- **Label** (600, 0.6875rem, 0.16em, uppercase, wdth 125, Etch Grey): every etched label: header, rail, detents, spec keys, channel titles, contact field names, footer.
- **Data** (Martian Mono 400, 0.8125rem, snug): spec plate values.

### Named Rules
**The Scale Contrast Rule.** Hierarchy comes from the jump between 6rem display and 0.6875rem label, not from containers, colour or weight ladders in between.

**The Etched Label Rule.** A label is always expanded, uppercase, tracked 0.14em to 0.16em and Etch Grey; it turns Ink when its element is live. A label names a control, field or plate. It is never a kicker above a heading.

## Layout

One rounded chassis inset from the viewport by 6px, 12px, then 16px (mobile, sm, lg). Inside it, a centred container of at most 1440px with side gutters of 20px, 40px and 56px. From lg (1024px), a 160px station rail column sits left of the content with a 48px gap; the rail is sticky and hidden below lg. Content uses a 12-column grid at lg: hero 7/5 (type/dial), profile 6/6 with the spec plate first on desktop and prose first on mobile, headline rows 7/5. The hero fills the small viewport height (100svh). Stations are separated by grooves and padded 96px vertically, 128px from lg (contact 144px). The stack strip runs 2, 3, then 6 columns (base, md, xl), divided by milled vertical seams rather than gaps. Breakpoints are Tailwind defaults (640, 768, 1024, 1280).

## Elevation & Depth

Depth is milled, not lifted. Surfaces sit in the metal: recesses are cut in with dark inset shadows and a 1px highlight on their lower lip; plates and keys sit proud with a 1px top chamfer highlight, a 1px black outline and a short, tight drop. The chassis carries a fine fractal-noise grain (bead-blast) and a long, soft ambient shadow onto the void. Grooves are 2px lines: 1px black over 1px faint white. Light is the only glow: the lit lamp, the dial bead and a pointer-following radial sheen (screen blend, hidden on touch). Exact shadow stacks are in `.impeccable/design.json`.

### Named Rules
**The Chamfer Rule.** Every raised surface has a 1px inset top highlight (white at 6% to 9%) and a 1px dark outline. Every recessed surface has a dark inner shadow and a 1px light lower lip.

**The No Float Rule.** Nothing hovers. Drops stay tight and negative-spread (for example 0 8px 16px -8px); there are no blurred card shadows and no hard offset shadows.

## Shapes

Machined corners, small and consistent: 6px on keys and channel plates, 10px on the readout window, 12px on the spec plate and mobile chassis, 16px on the chassis from sm. Lamps, list dots, fasteners and the dial are perfect circles. Hexagon-socket fasteners pin the chassis corners, the spec plate corners and the footer. Edges are drawn with box-shadow chamfers, not CSS borders, except the 1px black seams between spec rows and stack columns.

## Components

### Buttons (push-keys)
- **Shape:** gently machined corners (6px), 48px tall, 22px side padding, expanded uppercase legend.
- **Key (black):** Plate Black gradient face, Ink legend, chamfer highlight and 1px Chamfer Edge outline. Can carry a lamp at its trailing edge that lights on hover and focus.
- **Key Alu (primary):** raw aluminium gradient face, Anodised Black legend with a 1px white text-shadow, stronger top highlight. One per view: the Starkey Digital action.
- **Hover / Focus / Active:** hover brightens the face gradient; press drops the key 1px and collapses its shadow (120ms, ease-out-expo); focus draws a 1px orange outline offset 3px.

### Status Lamp
- **Style:** 6px circle, Milled Groove, inset dark shadow. **On:** Indicator Orange with a 10px glow. Transitions 180ms. Used beside detents, rail links, channel titles, contact rows and inside keys.

### Cards / Containers (plates and recesses)
- **Spec plate:** Plate Black with grain, 12px corners, four corner fasteners, an etched centred title, rows of etched key and mono value split by 1px black seams with a faint highlight. Rows bound to a lens light their label and lamp.
- **Channel plate:** small 6px plate heading each stack column: lamp plus etched title, 64px min height.
- **Readout window:** recessed smoked glass, 10px corners, glass sheen overlay, Title headline and Soft Ink lines; content swaps with a clip and blur reveal.

### Navigation (station rail)
- Sticky left rail, lg and up only. Etched links with a lamp; the current station turns Ink and lights its lamp, tracked by scroll position.

### Contact outputs
- Full-width rows between grooves: lamp, etched field name, Output-size value, arrow. Hover lights the lamp and nudges the arrow up and right (300ms).

### The Dial (signature)
- A knurled steel knob (repeating conic gradient) on a recessed bezel, a concentric-turned cap, a recessed pointer with an orange bead, a fixed glint, 33 ticks over a 156-degree arc with majors at the three detents, and etched detent buttons around it. Size clamp(12rem, 22vw, 20rem). It turns by drag, arrow keys, Home/End or a detent click, settles on a spring (stiffness 240, damping 19) and sets `data-lens` on the root, which lights every element bound to that lens. On load it sweeps in from -100 degrees with a slight overshoot. Reduced motion snaps.

## Do's and Don'ts

### Do:
- **Do** put every surface on metal: chassis, plate or recess, with grain and chamfer edges.
- **Do** light Indicator Orange only on the live element, always with its glow.
- **Do** set labels in the etched style (0.6875rem, 600, 0.16em, uppercase, wdth 125) and switch them to Ink when live.
- **Do** separate stations with 2px grooves and station names on the left rail, not with boxed sections.
- **Do** make controls physical: 1px press travel, sprung settling, lamp feedback.
- **Do** give reduced-motion users instant states for etch, boot, reveal, sweep and dial.

### Don't:
- **Don't** add a second accent colour or use orange for headings, fills or decoration.
- **Don't** use blue-tinted blacks or navy.
- **Don't** wrap content in floating cards or use blurred, lifted card shadows; plates are fastened nameplates, used for the spec sheet and channel headings.
- **Don't** use terminal snippets, neon glows or a grid of skill cards.
- **Don't** put a kicker or eyebrow label above a headline.
- **Don't** use more than one raw-aluminium key in a view.
