---

description: "Implementation tasks for the modern storefront landing page"
---

# Tasks: Modern Storefront Landing Page

**Input**: Design documents from `/specs/001-modern-storefront/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [storefront UI contract](./contracts/storefront-ui-contract.md), [quickstart.md](./quickstart.md)

**Tests**: Automated UI tests are required by the project constitution and this plan. Write each story’s tests before its implementation and confirm they fail before implementing the corresponding behavior.

**Organization**: Tasks are grouped by user story so each increment can be implemented and independently validated.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel with tasks that change different files and have no incomplete dependencies.
- **[US#]**: Maps a task to a user story in [spec.md](./spec.md).

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Establish the quality tooling needed by the constitution before changing feature behavior.

- [X] T001 Add Vitest, React Testing Library, user-event, jsdom, and a `test` script in `ECommerce/package.json`.
- [X] T002 Configure the browser-like test environment and testing-library cleanup in `ECommerce/vitest.config.ts` and `ECommerce/src/test/setup.ts`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Build the typed mock-data, visual, and application-shell foundation shared by all storefront stories.

**⚠️ CRITICAL**: Complete this phase before starting any user story.

- [X] T003 [P] Create original local audience and brand images—three audience tiles and at least four brand tiles—in `ECommerce/src/assets/storefront/`, with no remote placeholders or copied third-party assets.
- [X] T004 [P] Define `ShoppingAudience`, `StorefrontCategory`, `LandingVisualTile`, `FeaturedBrand`, `MockResultItem`, and discriminated `DiscoveryViewState` types in `ECommerce/src/types/storefront.ts`; enforce the documented rules: "Unique stable identifier; Women is the initial selection", all tile/brand labels are required, and `brandId` is optional only for result items.
- [X] T005 Create typed audiences, five shared categories, visual tiles, at least four featured brands, mock result items, and the `getLandingContent`, `searchMockContent`, `getCategoryMockResults`, and `getBrandMockResults` operations in `ECommerce/src/data/storefront.ts`; implement the documented rule that search input is trimmed and matching is case-insensitive and audience-scoped.
- [X] T006 Replace the Vite starter global constraints with a full-width white baseline in `ECommerce/src/index.css` and expand the clean storefront MUI theme in `ECommerce/src/theme.ts`, including responsive defaults and reduced-motion-safe transitions.
- [X] T007 Apply `ThemeProvider` and `CssBaseline` around the existing application root in `ECommerce/src/main.tsx` without removing `CartProvider` ownership in `ECommerce/src/App.tsx`.

**Checkpoint**: Typed local data, original visual assets, white responsive shell, and test tooling are ready. User-story work can begin.

---

## Phase 3: User Story 1 - Choose an audience and discover products (Priority: P1) 🎯 MVP

**Goal**: Shoppers can select Women, Men, or Kids from the header or image tiles, search within that audience, see an in-place mock result, and return to browsing.

**Independent Test**: Select every audience from both controls, submit a valid query, verify the in-place audience-scoped result, then return to the active audience’s discovery view; verify whitespace input leaves the view unchanged and provides guidance.

### Tests for User Story 1

- [X] T008 [US1] Write failing tests for header/tile audience synchronization, valid audience-scoped in-place search results, Return to browsing, and whitespace-search guidance in `ECommerce/src/pages/home/__tests__/storefront.test.tsx`.

### Implementation for User Story 1

- [X] T009 [P] [US1] Implement accessible Women/Men/Kids selection, active-state semantics, visible focus, and the existing cart affordance in `ECommerce/src/components/navbar/Navbar.tsx`.
- [X] T010 [P] [US1] Implement labeled, image-led audience entry controls with local-image fallbacks in `ECommerce/src/pages/home/components/AudienceTiles.tsx`.
- [X] T011 [P] [US1] Implement the contextual search control, trimmed-input validation, and inline empty-input guidance in `ECommerce/src/pages/home/components/StorefrontSearch.tsx`.
- [X] T012 [P] [US1] Implement in-place search result and empty-result presentations with source/audience labels and a Return to browsing action in `ECommerce/src/pages/home/components/MockResults.tsx` and `ECommerce/src/pages/home/components/EmptyState.tsx`.
- [X] T013 [US1] Compose local active-audience and discovery-view state with the header, tiles, search, mock-data operations, and in-place result region in `ECommerce/src/pages/home/index.tsx`.
- [X] T014 [US1] Run and make the User Story 1 cases pass in `ECommerce/src/pages/home/__tests__/storefront.test.tsx`.

**Checkpoint**: Audience selection and contextual mock search work independently in place, preserve the cart/footer, and satisfy the P1 discovery journey.

---

## Phase 4: User Story 2 - Browse a clear fashion landing page (Priority: P1)

**Goal**: Shoppers can use the clean responsive header to reach Clothes, Shoes, Sport, Accessories, and Discounts for the active audience.

**Independent Test**: At desktop and compact viewport sizes, reach every required category in no more than two interactions; activate a category and verify the in-place, active-audience result or a clear empty state without horizontal scrolling.

### Tests for User Story 2

- [X] T015 [US2] Write failing tests for all five category controls, active-audience category results, keyboard activation, and compact-navigation reachability in `ECommerce/src/pages/home/__tests__/storefront.test.tsx`.

### Implementation for User Story 2

- [X] T016 [US2] Add the Clothes, Shoes, Sport, Accessories, and Discounts navigation paths, active-audience filtering, semantic selection state, and accessible compact navigation to `ECommerce/src/components/navbar/Navbar.tsx`.
- [X] T017 [US2] Wire category activation to the `category-results` and `empty-results` view states in `ECommerce/src/pages/home/index.tsx` and reuse `ECommerce/src/pages/home/components/MockResults.tsx` for the in-place return flow.
- [X] T018 [US2] Run and make the User Story 2 category, keyboard, and compact-navigation cases pass in `ECommerce/src/pages/home/__tests__/storefront.test.tsx`.

**Checkpoint**: The white responsive storefront provides all five category paths and in-place category outcomes without compromising User Story 1.

---

## Phase 5: User Story 3 - Explore featured brands (Priority: P2)

**Goal**: Shoppers can discover at least four featured brands through labeled visual tiles that emphasize on hover/focus and produce in-place collection results.

**Independent Test**: View at least four brand tiles, use keyboard and pointer/touch activation to open a brand result in place, return to browsing, and confirm reduced-motion behavior preserves emphasis without reliance on motion.

### Tests for User Story 3

- [X] T019 [US3] Write failing tests for at least four labeled brand tiles, keyboard brand activation, in-place brand results, Return to browsing, image fallback, and reduced-motion-safe emphasis in `ECommerce/src/pages/home/__tests__/storefront.test.tsx`.

### Implementation for User Story 3

- [X] T020 [US3] Implement the featured-brands section with local-image fallback, focus/hover emphasis, touch/keyboard activation, and reduced-motion styling in `ECommerce/src/pages/home/components/FeaturedBrands.tsx`.
- [X] T021 [US3] Wire featured-brand activation to the `brand-results` and `empty-results` view states in `ECommerce/src/pages/home/index.tsx` and reuse `ECommerce/src/pages/home/components/MockResults.tsx` for the in-place return flow.
- [X] T022 [US3] Run and make the User Story 3 brand-discovery, fallback, keyboard, and reduced-motion cases pass in `ECommerce/src/pages/home/__tests__/storefront.test.tsx`.

**Checkpoint**: All user stories are independently functional and preserve their in-place discovery contract.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Validate the complete storefront against its accessibility, responsive, and quality requirements.

- [X] T023 Verify and refine full-width responsive layouts, visible focus, contrast, semantic labels, missing-content fallbacks, and reduced-motion behavior across `ECommerce/src/index.css`, `ECommerce/src/theme.ts`, `ECommerce/src/components/navbar/Navbar.tsx`, and `ECommerce/src/pages/home/components/`.
- [X] T024 Run the full validation sequence—`npm run lint`, `npm run test -- --run`, and `npm run build`—from `ECommerce/`, resolving every failure.
- [X] T025 Execute and record the manual viewport, keyboard, cart/footer-preservation, empty-state, and visual checks in `specs/001-modern-storefront/quickstart.md`.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1** has no dependencies.
- **Phase 2** depends on Phase 1 and blocks every user story.
- **Phase 3 (US1)** depends on Phase 2 and is the MVP.
- **Phase 4 (US2)** depends on Phase 3 because it extends the shared header and page state.
- **Phase 5 (US3)** depends on Phase 3 because it uses the shared in-place results flow; it can proceed alongside Phase 4 after US1 is complete if separate work avoids the shared `index.tsx` and test file.
- **Phase 6** depends on all selected user-story phases.

### User Story Dependencies

- **US1 (P1)**: Foundation only; independently delivers audience selection and search.
- **US2 (P1)**: Extends US1’s header and view state with category actions.
- **US3 (P2)**: Extends US1’s mock-result contract with brand actions.

### Parallel Opportunities

- T003 and T004 can proceed in parallel after test setup.
- T004 and T006 can proceed in parallel; T005 follows T004 and T003.
- In US1, T009 through T012 can proceed in parallel after T005–T007; T013 integrates them.
- After US1, the brand component in T020 can be developed in parallel with category header work in T016, but the shared page-state and test-file changes remain sequential.

## Parallel Example: User Story 1

```text
Task: "Implement accessible Women/Men/Kids selection and cart affordance in ECommerce/src/components/navbar/Navbar.tsx"
Task: "Implement image-led audience controls in ECommerce/src/pages/home/components/AudienceTiles.tsx"
Task: "Implement contextual search in ECommerce/src/pages/home/components/StorefrontSearch.tsx"
Task: "Implement in-place result presentations in ECommerce/src/pages/home/components/MockResults.tsx and EmptyState.tsx"
```

## Implementation Strategy

### MVP First (US1 only)

1. Complete setup and foundation (T001–T007).
2. Write the US1 tests (T008) and confirm they fail.
3. Complete T009–T013, then make US1 tests pass (T014).
4. Validate the audience and search journey independently before adding categories or brands.

### Incremental Delivery

1. Deliver US1 for the core audience-selection and search journey.
2. Add US2 for the five category paths and responsive compact navigation.
3. Add US3 for visual featured-brand discovery and motion-aware interaction.
4. Complete cross-cutting validation last.
