## ADDED Requirements

### Requirement: Homepage renders raffle listing cards from structured data
The frontend SHALL render a listing showcase on the homepage from a structured data source that can be mocked or replaced later without rewriting presentation components.

#### Scenario: Listing data is available
- **WHEN** the homepage receives one or more raffle listings from its configured data source
- **THEN** the page SHALL render a collection of listing cards
- **AND** each rendered card SHALL correspond to one listing record
- **AND** the card collection SHALL preserve a consistent ordering strategy

### Requirement: Listing cards expose core raffle metadata
Each listing card SHALL display the metadata needed to identify and compare raffle entries, including visual asset context and raffle economics.

#### Scenario: User inspects a listing card
- **WHEN** a listing card is displayed on the homepage
- **THEN** it SHALL show the listing name and primary image
- **AND** it SHALL show price or price-per-ticket information
- **AND** it SHALL show ticket progress or total ticket availability when present
- **AND** it SHALL show the listing type, token standard, or equivalent item classification when available
- **AND** it SHALL show the raffle end date or remaining time context

### Requirement: Listing showcase supports highlighted entries
The listing showcase SHALL support visually distinct treatment for special or promoted listings without breaking the shared card model.

#### Scenario: A special listing is present
- **WHEN** a listing record is flagged as special or promoted
- **THEN** the clone SHALL apply a distinct visual treatment to that card
- **AND** the card SHALL still display the same baseline listing metadata as standard entries
- **AND** the special treatment SHALL not prevent the layout from remaining responsive