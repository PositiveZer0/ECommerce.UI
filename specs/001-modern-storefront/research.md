# Research: Modern Storefront Landing Page

## Decision: Keep discovery state local to the home feature

**Rationale**: The application has a single rendered home experience, no router, no global state library, and the specification requires discovery results to replace landing content in place. A typed local view state is the smallest solution and keeps the future API seam focused on data rather than navigation.

**Alternatives considered**:

- Add routes for results: rejected because it conflicts with the clarified in-place requirement and introduces a router solely for this feature.
- Add a global state library: rejected because the state is page-local and short-lived.

## Decision: Use typed local mock data and a small data-access boundary

**Rationale**: The initial release must work without a backend while future catalog integration is expected. A typed data module with query functions gives all interactions a consistent contract and limits a later API migration to one boundary.

**Alternatives considered**:

- Embed records in individual components: rejected because audience/category/brand results would drift and be harder to replace with API-backed data.
- Call a provisional external endpoint: rejected because no backend contract is available and it would make the mock release unreliable.

## Decision: Extend Material UI and the existing theme rather than add a styling framework

**Rationale**: Material UI and Emotion are already installed and existing components use MUI responsive styling. Expanding the unused theme and applying a global baseline creates the requested white, full-width design without an extra styling dependency.

**Alternatives considered**:

- Add a CSS framework: rejected because it duplicates existing capability and conflicts with the dependency-minimization principle.
- Retain the Vite starter CSS: rejected because its dark color scheme, centered body, and constrained root conflict with the storefront requirements.

## Decision: Use original checked-in local visual assets

**Rationale**: The landing page needs reliable visual tiles, and the specification excludes copied third-party branding/assets. Local original assets avoid broken remote placeholders and make the mock experience deterministic.

**Alternatives considered**:

- Remote placeholder images: rejected because availability and presentation cannot be controlled.
- Reuse the reference store's imagery or branding: rejected because the reference only informs interaction and information architecture.

## Decision: Add Vitest and React Testing Library

**Rationale**: The repository has no test runner, while the constitution requires automated tests for behavior changes and explicitly prefers Vitest and React Testing Library for this Vite application. The additions cover the feature’s interactive and accessibility-critical behavior.

**Alternatives considered**:

- Manual checks only: rejected because audience selection, in-place result state, and keyboard behavior need regression coverage.
- End-to-end tooling only: rejected for initial coverage because the feature can be tested more quickly and precisely at the component/page level.
