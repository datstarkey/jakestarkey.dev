# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: other engineers and developers who look Jake Starkey up — after meeting him, seeing his GitHub, or hearing of Starkey Digital — and want to know who he is, what he builds and how he thinks. They are technically literate and quick to spot filler.

Secondary, growing: founders and leadership teams sizing Jake up as a CTO, and in future as a fractional CTO. They need to see technical depth and the judgement to run engineering as a business function.

## Product Purpose

The personal home page of Jake Starkey at jakestarkey.dev. It exists so a visitor leaves with a clear, memorable sense of who Jake is. Success means one of three outcomes:

- the visitor remembers him;
- they go on to Starkey Digital;
- they get in touch by email.

## Positioning

Jake is a serious technical leader: CTO-level, and aiming to offer fractional CTO work in future. He is a systems architect with 10+ years building and scaling high-performance systems, and CEO and founder of Starkey Digital. The page covers the whole picture, from architecture decisions down to the deployment pipeline: Svelte/SvelteKit and ASP.NET Core by preference, Kubernetes and GitOps underneath.

## Operating Context

- Visitors arrive on a single page, usually from a link, a GitHub profile or a search for his name.
- Read on desktop and phone.
- Jake writes and edits the content himself in the repo.

## Capabilities and Constraints

- Single page today: bio, skills by category, and contact.
- Static export (`output: 'export'`) deployed to Cloudflare Workers Assets. No server runtime, forms or backend, so contact is links only.
- Stack: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4 (config in `src/app/globals.css`), Biome, bun.
- Skills data lives in `src/data/skills.ts`.
- The old Contact copy ("open to platform engineering and full stack development roles") is retired: the page positions Jake as a CTO, not a job seeker.
- Open decision: whether fractional CTO work is offered now or framed as future. Do not state availability or terms until Jake confirms.
- Starkey Digital links to https://starkeydigital.com (resolves; confirm with Jake if a different address is preferred).

## Brand Commitments

- Name: Jake Starkey. Handle: `datstarkey` (GitHub). Domain: jakestarkey.dev.
- Company: Starkey Digital (CEO & founder).
- Location: North West, UK.
- Contact email: jake.starkey@starkeydigital.com.
- Voice in current copy: first person, direct, plain, dry ("make shipping boring in the best possible way"). It is confident without hype.

## Evidence on Hand

- Bio copy in `src/app/components/About/About.tsx`.
- Skills inventory in `src/data/skills.ts`.
- GitHub profile: https://github.com/datstarkey.
- Favicons and icons in `public/`.
- No curated projects, case studies, testimonials, client logos, metrics or press. Do not invent any; point to GitHub instead.

## Product Principles

1. Built for engineers. Say concrete, true things; no buzzwords or inflated claims.
2. Show-off craft, serious substance. The page itself demonstrates engineering taste; the words read like a CTO, not a junior portfolio.
3. Memorable over exhaustive. One clear impression of who Jake is beats a complete CV.
4. Starkey Digital and email are the two ways forward; keep both easy to reach.
5. Only real evidence. Where there is no proof, there is no claim.
