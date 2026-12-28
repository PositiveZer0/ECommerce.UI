# Storefront UI Contract

## Scope

This contract defines the interface between the home page, its typed mock-data boundary, and user interactions. It is deliberately local for the first release; no network interface is exposed.

## Data-access contract

| Operation | Input | Output | Required behavior |
|---|---|---|---|
| `getLandingContent` | active audience | audience tile, applicable categories, applicable brands | Returns deterministic local content for the active audience. |
| `searchMockContent` | active audience, trimmed query | result items | Matches only active-audience items and returns an empty collection when none match. |
| `getCategoryMockResults` | active audience, category id | result items | Returns only items matching both inputs. |
| `getBrandMockResults` | active audience, brand id | result items | Returns only items matching both inputs. |

## Interaction contract

| Trigger | Preconditions | State change | User-visible result |
|---|---|---|---|
| Select audience | Any landing state | Set active audience; set view to `browse` | Header and tiles show the selection; matching discovery content is shown. |
| Submit search | Non-empty trimmed query | Set `search-results` or `empty-results` | Discovery region identifies the query and active audience. |
| Submit empty search | Empty/whitespace query | No view-state change | Inline guidance asks for a search term. |
| Activate category | Category is available for active audience | Set `category-results` or `empty-results` | Discovery region identifies the category and active audience. |
| Activate featured brand | Brand is available for active audience | Set `brand-results` or `empty-results` | Discovery region identifies the brand and active audience. |
| Return to browsing | Any results state | Set `browse` | Audience-specific discovery content is restored. |

## Accessibility and presentation contract

- Audience, category, brand, search, cart, and return controls have programmatic names and visible keyboard focus.
- Audience and category controls communicate the active selection semantically.
- Brand expansion is available as visual emphasis for pointer hover and keyboard focus; activation does not depend on hover.
- With reduced-motion preference, expansion movement is removed or substantially reduced while focus/selection emphasis remains clear.
- At narrow widths, all required controls remain reachable through an accessible compact header/navigation control.
- Missing imagery renders a labeled non-image fallback without removing the action.

## Future API replacement boundary

A catalog adapter may replace the data-access operations only when a backend contract is available. It must preserve the operation inputs, active-audience scoping, empty-result behavior, and UI view-state variants defined here.
