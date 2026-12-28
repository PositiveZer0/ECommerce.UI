export type AudienceId = 'women' | 'men' | 'kids'

export type CategoryId =
  | 'clothes'
  | 'shoes'
  | 'sport'
  | 'accessories'
  | 'discounts'

export interface ShoppingAudience {
  id: AudienceId
  label: string
  heroTileId: string
  searchHint: string
}

export interface StorefrontCategory {
  id: CategoryId
  label: string
  audiences: AudienceId[]
}

export interface LandingVisualTile {
  id: string
  audienceId: AudienceId
  title: string
  subtitle: string
  image: string
  resultLabel: string
}

export interface FeaturedBrand {
  id: string
  label: string
  image: string
  audiences: AudienceId[]
  resultLabel: string
}

export interface MockResultItem {
  id: string
  title: string
  description: string
  image: string
  audiences: AudienceId[]
  categoryId: CategoryId
  brandId?: string
  keywords: string[]
}

export type DiscoveryViewState =
  | { kind: 'browse' }
  | { kind: 'search-results'; query: string; items: MockResultItem[] }
  | { kind: 'category-results'; category: StorefrontCategory; items: MockResultItem[] }
  | { kind: 'brand-results'; brand: FeaturedBrand; items: MockResultItem[] }
  | { kind: 'empty-results'; sourceLabel: string }
