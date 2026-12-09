---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

# Surface: home page (src/app/page.tsx)

Scope: the whole single-page site. Mode: persuade.
Audience: engineers checking Jake out; founders sizing him up as a CTO, and in future a fractional CTO.
Actions: go to Starkey Digital; email Jake; remember him.
Proof: real bio, spec facts and the stack only. No projects, metrics or testimonials exist; invent none.
Constraints: static export, no forms. User pinned (2026-12-09 redesign): friendly and chill but still a bit corporate; dark ground; slightly techy; one flashy moment; the Architect / CTO / Operator facets stay with a friendlier control than a dial; the photo leads the first viewport. The previous machined-metal world is the anti-reference.

## Direction contract

THESIS: The page is a small-run risograph zine printed on black stock: warm, hand-pulled, registered like an engineer did it. It refuses both the dark-dev template (terminal, neon glow, skill cards) and the friendly-dev template ("Hi 👋", circle avatar, rounded cards).

OWN-WORLD: Warm black stock with paper tooth and riso grain. Text in opaque white ink. Three riso inks, one per facet: Aqua (Architect), Sunflower (CTO), Coral (Operator); only the live facet's ink prints in colour and it owns whole regions (the portrait, the back cover). Halftone dot screens, registration marks, print rules, a colophon. Display and body in Bricolage Grotesque (ink traps); mono only for colophon data.

STORY: The visitor meets Jake's face as a big live halftone, reads one friendly line, prints the page in each facet's ink to see architect, CTO and operator, then reads the spread, the stack index and the back cover, and emails or goes to Starkey Digital.

FIRST VIEWPORT: Desktop: left ~45%, the portrait as a two-layer halftone (live ink plus white highlights) filling the viewport height. Right: "Hi, I'm Jake Starkey." in display type up to 6rem, overprinting the portrait edge; role line; three ink tabs with the facet readout; Starkey Digital (primary, white ink) and Email Jake. Registration marks at the corners. Mobile: portrait first, then the rest stacked.

FORM: Night Press, grounded candidate 6 of 7, assigned by the roll. seed:d47722432fff55e9. Raises:
- Clear-line album: colour saved for what the story needs; only the live ink prints in colour.
- Event display: one facet held at a time; its stack columns print, the rest screen back to a tint.
- Garden vistas: the load prints in one fixed order down one axis.
- Secession page: every state change is a print pass (layer slides in off-register and snaps true), never a fade.

Signature interaction and motion: picking a facet runs a print pass: the portrait's ink layer sweeps on top to bottom like a drum turning, off-register by a few px, and springs into register; the readout prints in with a clip. Pointer over the portrait swells the dots under it like a loupe. Load prints the white layer, then the ink pass, then the text, down one axis. Reduced motion means instant states.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open decisions
- Fractional CTO is framed as a conversation invite. Availability and terms are unconfirmed.
- The Open Graph image still shows the old metal design; it needs a new render or photo-based card.
