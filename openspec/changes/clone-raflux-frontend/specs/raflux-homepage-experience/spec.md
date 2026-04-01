## ADDED Requirements

### Requirement: Homepage presents the Raflux landing sequence
The homepage SHALL reproduce the Raflux landing experience with a branded intro or loading sequence followed by hero messaging that establishes the product identity.

#### Scenario: User lands on the homepage
- **WHEN** the homepage is opened from a fresh page load
- **THEN** the user SHALL see a branded landing sequence or intro state before the main homepage content settles
- **AND** the hero copy SHALL communicate the Raflux brand message
- **AND** the transition into the main homepage SHALL preserve the intended visual hierarchy of the live site

### Requirement: Homepage preserves the primary conversion path
The homepage SHALL expose a clear primary call to action that remains prominent within the hero area and site shell.

#### Scenario: User is ready to enter the product
- **WHEN** the user reaches the main homepage state
- **THEN** a primary call-to-action control SHALL be visible without requiring deep scrolling on desktop
- **AND** the same call to action SHALL remain reachable on mobile
- **AND** the call to action SHALL be visually emphasized relative to surrounding content

### Requirement: Homepage layout remains responsive
The homepage SHALL preserve the intended section ordering and content emphasis across desktop and mobile breakpoints.

#### Scenario: Layout changes between desktop and mobile
- **WHEN** the homepage is rendered at desktop and mobile widths
- **THEN** the clone SHALL maintain the same core content blocks in both layouts
- **AND** the mobile layout SHALL reflow content vertically where necessary instead of truncating it
- **AND** the desktop layout SHALL preserve the wider staged composition seen on the live site