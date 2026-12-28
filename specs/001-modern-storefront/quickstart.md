# Quickstart: Validate the Modern Storefront

## Prerequisites

- Node.js version compatible with the existing Vite project.
- Run all application commands from `ECommerce/`.
- Install the dependencies added by the implementation, including the planned test tooling.

## Start the application

```powershell
cd ECommerce
npm install
npm run dev
```

Open the local URL printed by the development server.

## Manual validation scenarios

1. Confirm the page fills the viewport with a light, white, uncluttered presentation and retains the cart and footer.
2. Select Women, Men, and Kids in both the header and their visual tiles. Confirm the active state synchronizes and restores audience-specific discovery content.
3. Confirm Clothes, Shoes, Sport, Accessories, and Discounts are reachable for the active audience.
4. Submit a valid search. Confirm the discovery region changes in place, names the query and audience, and Return to browsing restores the audience landing content.
5. Activate a category and a featured brand. Confirm each shows an in-place mock result or a clear empty state, never a broken page.
6. Submit whitespace-only search input. Confirm inline guidance is shown and the current content remains unchanged.
7. Use only the keyboard to operate all header controls, tiles, search, cart, and Return to browsing. Confirm visible focus and operable activation.
8. Check narrow mobile, tablet, laptop, and desktop widths. Confirm no horizontal scroll, clipped control, or overlapping content.
9. Enable the operating system/browser reduced-motion preference. Confirm brand-tile emphasis remains clear without noticeable movement.
10. Temporarily verify a missing mock image path during development. Confirm the labeled fallback preserves the related action.

## Automated verification

```powershell
cd ECommerce
npm run lint
npm run test -- --run
npm run build
```

The test suite must cover audience switching, in-place search/category/brand result states, Return to browsing, invalid search input, keyboard activation, and reduced-motion behavior. Lint, tests, and production build must finish successfully before the feature is complete.

## Implementation validation record

- 2026-09-26: `npm run test -- --run` passed (5 storefront interaction tests), and `npm run build` passed.
- 2026-09-26: `npm run lint` completed with no errors; one pre-existing Fast Refresh warning remains in `src/utils/cardContext.tsx`.
- 2026-09-26: Headless browser checks confirmed the desktop landing page, the full featured-brand section, and the compact header/search layout at Chrome's 500 px minimum headless viewport.

## Reference artifacts

- Entity and state rules: [data-model.md](./data-model.md)
- Interaction and accessibility behavior: [storefront-ui-contract.md](./contracts/storefront-ui-contract.md)
