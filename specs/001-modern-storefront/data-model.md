# Data Model: Modern Storefront Landing Page

All entities are local, typed mock data for the first release. They contain no personal, payment, authentication, or persisted customer data.

## ShoppingAudience

| Field | Type | Rules |
|---|---|---|
| `id` | `women` \| `men` \| `kids` | Unique stable identifier; Women is the initial selection. |
| `label` | string | Visible, accessible audience label. |
| `heroTileId` | string | References one landing visual tile. |
| `searchHint` | string | Describes the active audience in the search control. |

## StorefrontCategory

| Field | Type | Rules |
|---|---|---|
| `id` | `clothes` \| `shoes` \| `sport` \| `accessories` \| `discounts` | Unique stable identifier. |
| `label` | string | Required visible navigation label. |
| `audiences` | ShoppingAudience id[] | Contains each audience supported by the category. |

## LandingVisualTile

| Field | Type | Rules |
|---|---|---|
| `id` | string | Unique. |
| `audienceId` | ShoppingAudience id | Required; one tile per audience in the first release. |
| `title` | string | Required accessible name. |
| `image` | local asset reference | Required; render a labeled fallback if unavailable. |
| `resultLabel` | string | Displayed when activated. |

## FeaturedBrand

| Field | Type | Rules |
|---|---|---|
| `id` | string | Unique. |
| `label` | string | Required visible and accessible brand name. |
| `image` | local asset reference | Required; fallback preserves label and action. |
| `audiences` | ShoppingAudience id[] | One or more supported audiences. |
| `resultLabel` | string | Displayed in the in-place brand result state. |

## MockResultItem

| Field | Type | Rules |
|---|---|---|
| `id` | string | Unique stable mock identifier. |
| `title` | string | Required visible label. |
| `image` | local asset reference | Required or replaced with an accessible fallback. |
| `audiences` | ShoppingAudience id[] | Used to scope results. |
| `categoryId` | StorefrontCategory id | Used for category results. |
| `brandId` | FeaturedBrand id (optional) | Used for brand results. |
| `keywords` | string[] | Used for case-insensitive mock text matching. |

## DiscoveryViewState

| Variant | Required fields | Transition |
|---|---|---|
| `browse` | active audience | Initial state; restored by Return to browsing. |
| `search-results` | active audience, trimmed query, result ids | Entered by valid search submission. |
| `category-results` | active audience, category id, result ids | Entered by category activation. |
| `brand-results` | active audience, brand id, result ids | Entered by featured-brand activation. |
| `empty-results` | active audience, source label | Entered when a valid discovery action has no matching mock content. |

## Relationships and validation

- One shopping audience owns one visual entry tile and scopes every discovery result.
- Categories and brands may support multiple audiences; their result query is always additionally limited by the active audience.
- A search query is trimmed before evaluation. Empty or whitespace-only input does not change the view state and displays inline guidance.
- Selecting an audience changes the active audience and restores `browse` state with that audience’s content.
- Category, brand, and search activation replace only the landing discovery region; the header, current audience selection, cart, and footer remain available.
- All actions can result in an empty state; no action produces a broken destination.
