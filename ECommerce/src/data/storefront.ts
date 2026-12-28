import accessoriesImage from '../assets/storefront/vale.png'
import kidsImage from '../assets/storefront/kids.png'
import menImage from '../assets/storefront/men.png'
import tailoringImage from '../assets/storefront/northline-v2.png'
import sneakersImage from '../assets/storefront/aureon.png'
import sportImage from '../assets/storefront/stride-v2.png'
import womenImage from '../assets/storefront/women.png'
import type {
  AudienceId,
  CategoryId,
  FeaturedBrand,
  LandingVisualTile,
  MockResultItem,
  ShoppingAudience,
  StorefrontCategory,
} from '../types/storefront'

export const audiences: ShoppingAudience[] = [
  { id: 'women', label: 'Women', heroTileId: 'women-style', searchHint: 'Search women\'s style' },
  { id: 'men', label: 'Men', heroTileId: 'men-style', searchHint: 'Search men\'s style' },
  { id: 'kids', label: 'Kids', heroTileId: 'kids-style', searchHint: 'Search kids\' style' },
]

export const categories: StorefrontCategory[] = [
  { id: 'clothes', label: 'Clothes', audiences: ['women', 'men', 'kids'] },
  { id: 'shoes', label: 'Shoes', audiences: ['women', 'men', 'kids'] },
  { id: 'sport', label: 'Sport', audiences: ['women', 'men', 'kids'] },
  { id: 'accessories', label: 'Accessories', audiences: ['women', 'men', 'kids'] },
  { id: 'discounts', label: 'Discounts', audiences: ['women', 'men', 'kids'] },
]

export const audienceTiles: LandingVisualTile[] = [
  { id: 'women-style', audienceId: 'women', title: 'Women', subtitle: 'New season, your way', image: womenImage, resultLabel: 'Women\'s edit' },
  { id: 'men-style', audienceId: 'men', title: 'Men', subtitle: 'Everyday, considered', image: menImage, resultLabel: 'Men\'s edit' },
  { id: 'kids-style', audienceId: 'kids', title: 'Kids', subtitle: 'Made for every adventure', image: kidsImage, resultLabel: 'Kids\' edit' },
]

export const featuredBrands: FeaturedBrand[] = [
  { id: 'aureon', label: 'Aureon Studio', image: sneakersImage, audiences: ['women', 'men', 'kids'], resultLabel: 'Aureon Studio collection' },
  { id: 'vale', label: 'Vale Atelier', image: accessoriesImage, audiences: ['women', 'men'], resultLabel: 'Vale Atelier collection' },
  { id: 'stride', label: 'Stride Form', image: sportImage, audiences: ['women', 'men', 'kids'], resultLabel: 'Stride Form collection' },
  { id: 'northline', label: 'Northline', image: tailoringImage, audiences: ['women', 'men'], resultLabel: 'Northline collection' },
]

export const mockResultItems: MockResultItem[] = [
  { id: 'w-blazer', title: 'Soft tailoring set', description: 'Relaxed cream blazer and trousers', image: womenImage, audiences: ['women'], categoryId: 'clothes', brandId: 'northline', keywords: ['blazer', 'tailoring', 'cream', 'women'] },
  { id: 'w-sneaker', title: 'Silver line trainers', description: 'Everyday light-step sneakers', image: sneakersImage, audiences: ['women'], categoryId: 'shoes', brandId: 'aureon', keywords: ['sneakers', 'trainers', 'shoes', 'women'] },
  { id: 'w-bag', title: 'Sculpted shoulder bag', description: 'A refined warm-camel essential', image: accessoriesImage, audiences: ['women'], categoryId: 'accessories', brandId: 'vale', keywords: ['bag', 'accessories', 'leather', 'women'] },
  { id: 'w-sport', title: 'Tempo running layer', description: 'Light technical movement layer', image: sportImage, audiences: ['women'], categoryId: 'sport', brandId: 'stride', keywords: ['sport', 'running', 'jacket', 'women'] },
  { id: 'm-overshirt', title: 'Structured overshirt', description: 'A charcoal layer for every day', image: menImage, audiences: ['men'], categoryId: 'clothes', brandId: 'northline', keywords: ['overshirt', 'shirt', 'charcoal', 'men'] },
  { id: 'm-sneaker', title: 'Studio runners', description: 'Minimal comfort for the city', image: sneakersImage, audiences: ['men'], categoryId: 'shoes', brandId: 'aureon', keywords: ['sneakers', 'running', 'shoes', 'men'] },
  { id: 'm-watch', title: 'Everyday details', description: 'Quiet accessories, considered', image: accessoriesImage, audiences: ['men'], categoryId: 'accessories', brandId: 'vale', keywords: ['accessories', 'watch', 'bag', 'men'] },
  { id: 'm-sport', title: 'Track set', description: 'Technical layers for movement', image: sportImage, audiences: ['men'], categoryId: 'sport', brandId: 'stride', keywords: ['sport', 'track', 'running', 'men'] },
  { id: 'k-layer', title: 'Colour-pop layers', description: 'Bright pieces for every plan', image: kidsImage, audiences: ['kids'], categoryId: 'clothes', keywords: ['kids', 'clothes', 'colour', 'layers'] },
  { id: 'k-sneaker', title: 'Playground trainers', description: 'Easy, light, and ready to go', image: sneakersImage, audiences: ['kids'], categoryId: 'shoes', brandId: 'aureon', keywords: ['kids', 'trainers', 'sneakers', 'shoes'] },
  { id: 'k-sport', title: 'Move-all-day set', description: 'Comfortable pieces for play', image: sportImage, audiences: ['kids'], categoryId: 'sport', brandId: 'stride', keywords: ['kids', 'sport', 'play', 'running'] },
  { id: 'w-offer', title: 'Seasonal style edit', description: 'Selected pieces at a special price', image: womenImage, audiences: ['women'], categoryId: 'discounts', keywords: ['sale', 'discounts', 'offer', 'women'] },
  { id: 'm-offer', title: 'Daily essentials edit', description: 'Selected pieces at a special price', image: menImage, audiences: ['men'], categoryId: 'discounts', keywords: ['sale', 'discounts', 'offer', 'men'] },
  { id: 'k-offer', title: 'Little explorers edit', description: 'Selected pieces at a special price', image: kidsImage, audiences: ['kids'], categoryId: 'discounts', keywords: ['sale', 'discounts', 'offer', 'kids'] },
  { id: 'k-cap', title: 'Weekend cap', description: 'A playful finishing touch', image: kidsImage, audiences: ['kids'], categoryId: 'accessories', keywords: ['kids', 'cap', 'accessories'] },
]

const scopedItems = (audienceId: AudienceId) =>
  mockResultItems.filter((item) => item.audiences.includes(audienceId))

export const getLandingContent = (audienceId: AudienceId) => ({
  audience: audiences.find((audience) => audience.id === audienceId) ?? audiences[0],
  tiles: audienceTiles,
  categories: categories.filter((category) => category.audiences.includes(audienceId)),
  brands: featuredBrands.filter((brand) => brand.audiences.includes(audienceId)),
})

export const searchMockContent = (audienceId: AudienceId, query: string) => {
  const normalizedQuery = query.trim().toLowerCase()
  if (!normalizedQuery) return []

  return scopedItems(audienceId).filter((item) =>
    [item.title, item.description, ...item.keywords].some((value) =>
      value.toLowerCase().includes(normalizedQuery),
    ),
  )
}

export const getCategoryMockResults = (audienceId: AudienceId, categoryId: CategoryId) =>
  scopedItems(audienceId).filter((item) => item.categoryId === categoryId)

export const getBrandMockResults = (audienceId: AudienceId, brandId: string) =>
  scopedItems(audienceId).filter((item) => item.brandId === brandId)
