## Why

The repository needs a concrete frontend target for building the Raflux product experience, and the existing live site provides the clearest reference for that baseline. Cloning the current raflux.io frontend establishes a shared implementation target for layout, branding, motion, and marketplace presentation before deeper product changes begin.

## What Changes

- Add a frontend application that recreates the current Raflux public website experience, starting with the branded homepage shell and primary landing flow.
- Reproduce the fixed navigation, footer status bar, metadata, typography, color system, and responsive layout patterns used by raflux.io.
- Implement the homepage intro and hero presentation, including the branded loading state, primary CTA, and mobile-specific layout behavior.
- Implement the homepage raffle listing showcase with support for image-driven cards and listing metadata such as asset name, token standard, price, ticket progress, listing type, and end date.
- Structure the frontend so branded UI primitives, sections, and listing presentation can be reused as the site expands beyond the initial clone.

## Capabilities

### New Capabilities
- `raflux-site-shell`: Global branding, metadata, navigation, footer status indicators, and responsive page chrome that match the live Raflux site.
- `raflux-homepage-experience`: The landing-page intro, hero messaging, call-to-action flow, and responsive homepage composition.
- `raflux-listing-showcase`: Presentation of live or mock raffle listings with image cards, item metadata, progress indicators, and special-listing treatment.

### Modified Capabilities
- None.

## Impact

- Introduces a new frontend codebase and project structure for the Raflux website clone.
- Affects routing, layout, styling, animation, asset management, and homepage data presentation.
- Likely adds web dependencies for a React or Next.js frontend, styling system, and animation support.
- Creates the baseline UI contract that later implementation and verification work will follow.