## ADDED Requirements

### Requirement: Raflux site shell preserves branded chrome
The frontend SHALL render a global site shell for the public website that matches the live Raflux brand presentation, including page metadata, brand identity, a fixed top navigation bar, and a footer-level utility bar.

#### Scenario: Homepage loads with branded shell
- **WHEN** a user opens the cloned homepage
- **THEN** the page metadata SHALL identify Raflux as a decentralized raffle platform
- **AND** the header SHALL remain fixed at the top of the viewport
- **AND** the header SHALL include the Raflux brand mark and a primary call-to-action control
- **AND** the footer utility bar SHALL be visible with status-style items for client network and websocket connection

### Requirement: Raflux site shell adapts across viewport sizes
The frontend SHALL preserve the core site shell on both desktop and mobile layouts without removing essential brand controls or utility information.

#### Scenario: User visits on a small viewport
- **WHEN** the cloned homepage is rendered on a mobile-sized viewport
- **THEN** the navigation and footer SHALL remain readable and accessible
- **AND** the primary call-to-action SHALL remain available without requiring horizontal scrolling
- **AND** the shell SHALL fit within the viewport width without clipped brand or status content