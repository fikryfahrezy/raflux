## Context

The requested change is a frontend clone of the current raflux.io website. The live site is a branded Next.js experience with a fixed top navigation bar, a footer showing client and websocket status indicators, a visually prominent landing flow, and a homepage powered by raffle listing data. The repository currently contains OpenSpec artifacts only, so this design needs to define a pragmatic baseline for implementation without assuming pre-existing frontend infrastructure.

The clone should prioritize visual and structural parity for the public-facing experience while staying maintainable in this repository. Because the site appears to combine static brand presentation with dynamic listing content, the implementation should separate page composition from data sourcing so the UI can be cloned first and wired to live data later.

## Goals / Non-Goals

**Goals:**
- Deliver a reusable frontend foundation that reproduces the Raflux homepage shell, branding, and responsive layout patterns.
- Recreate the landing-page experience, including the intro/loading state, hero messaging, CTA placement, and footer status treatment.
- Render raffle listing cards from a configurable data source so the visual clone does not depend on an unstable live API during initial implementation.
- Define a structure that supports later extension into more pages and richer marketplace behavior.

**Non-Goals:**
- Re-implement wallet connectivity, authentication, listing purchase flows, or blockchain transaction handling in this change.
- Guarantee pixel-perfect parity for every animation timing or visual effect on day one.
- Reverse-engineer private backend APIs from the live site.
- Build the full Raflux product surface beyond the initial public website clone.

## Decisions

### Use a component-based React or Next.js frontend shell
The live site is already served from Next.js, and the requested output is a website frontend clone. A component-based React stack, ideally Next.js with the App Router, matches the target site architecture and supports metadata, image optimization, layout composition, and responsive rendering cleanly.

Alternative considered: a plain static HTML/CSS clone.
Why not: it would be faster initially, but it would not scale well once the clone needs reusable sections, structured data, and incremental expansion into more routes.

### Separate site chrome, homepage sections, and listing presentation into distinct modules
Navigation, footer, intro/hero content, and listing cards are distinct concerns with different change rates. Splitting them into layout components, homepage section components, and listing display components keeps the implementation easier to test and iterate on.

Alternative considered: build the homepage as a single monolithic page component.
Why not: it would slow down future refinement and make visual parity work harder once multiple people touch the code.

### Use a configurable data adapter with mock-first data support
The live page includes listing data such as title, image, token standard, listing type, ticket counts, and end dates. The initial clone should support a stable internal adapter that can read seeded JSON or mock data while exposing a single boundary for future live API integration.

Alternative considered: connect directly to the live raflux.io data source during the first implementation pass.
Why not: it increases external coupling, creates reliability issues for local development, and is unnecessary for establishing the visual contract.

### Capture brand styling through shared design tokens and section-specific motion primitives
The site uses a recognizable dark theme, orange-highlighted status accents, and visually staged loading and hero states. Shared tokens for colors, spacing, typography, and border treatments should back the clone, while section-level motion can reproduce the most visible transitions without coupling every component to custom animation logic.

Alternative considered: write page-specific styles inline for each section.
Why not: it makes consistency and later theming significantly harder.

## Risks / Trade-offs

- [Visual parity gaps caused by missing hidden assets or undocumented motion details] -> Mitigation: prioritize layout, hierarchy, and visible content first, then refine timing and decorative effects during implementation review.
- [Homepage content on the live site may change while the clone is being built] -> Mitigation: treat the current observed homepage as the baseline snapshot and keep listing data configurable.
- [A clone built against mock data may diverge from future live API shapes] -> Mitigation: define a narrow listing view-model in the adapter and map external data into that shape.
- [Responsive behavior may be hard to infer from one inspection pass] -> Mitigation: bake explicit desktop and mobile requirements into the specs and verify both layouts during implementation.

## Migration Plan

1. Scaffold the frontend application and shared styling foundation.
2. Implement the global shell and homepage sections against static assets and mock listing data.
3. Verify desktop and mobile parity against the live site reference.
4. Optionally swap the mock adapter for a live data adapter once the UI contract is stable.

Rollback is straightforward because this change introduces a new frontend surface. If implementation needs to be backed out, remove the new frontend app and related build wiring without affecting existing OpenSpec content.

## Open Questions

- Should the implementation target only the homepage initially, or should additional public routes from the live site be cloned in the same phase if discovered during build-out?
- Should the first implementation ship with entirely static seeded data, or should it include an environment-gated live data fetch path from the start?
- Are brand assets expected to be copied locally into the repo, or referenced externally during the initial prototype?