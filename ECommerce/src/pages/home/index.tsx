import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import Footer from '../../components/footer/Footer'
import Navbar from '../../components/navbar/Navbar'
import {
  audiences,
  getBrandMockResults,
  getCategoryMockResults,
  getLandingContent,
  searchMockContent,
} from '../../data/storefront'
import type { AudienceId, DiscoveryViewState, FeaturedBrand, StorefrontCategory } from '../../types/storefront'
import AudienceTiles from './components/AudienceTiles'
import FeaturedBrands from './components/FeaturedBrands'
import MockResults from './components/MockResults'
import StorefrontSearch from './components/StorefrontSearch'

const Home = () => {
  const [activeAudience, setActiveAudience] = useState<AudienceId>('women')
  const [view, setView] = useState<DiscoveryViewState>({ kind: 'browse' })
  const content = getLandingContent(activeAudience)

  const selectAudience = (audienceId: AudienceId) => {
    setActiveAudience(audienceId)
    setView({ kind: 'browse' })
  }

  const search = (query: string) => {
    const trimmedQuery = query.trim()
    if (!trimmedQuery) return false
    const items = searchMockContent(activeAudience, trimmedQuery)
    setView(items.length ? { kind: 'search-results', query: trimmedQuery, items } : { kind: 'empty-results', sourceLabel: `"${trimmedQuery}"` })
    return true
  }

  const selectCategory = (category: StorefrontCategory) => {
    const items = getCategoryMockResults(activeAudience, category.id)
    setView(items.length ? { kind: 'category-results', category, items } : { kind: 'empty-results', sourceLabel: category.label })
  }

  const selectBrand = (brand: FeaturedBrand) => {
    const items = getBrandMockResults(activeAudience, brand.id)
    setView(items.length ? { kind: 'brand-results', brand, items } : { kind: 'empty-results', sourceLabel: brand.label })
  }

  return (
    <>
      <Navbar audiences={audiences} categories={content.categories} activeAudience={activeAudience} onAudienceChange={selectAudience} onCategorySelect={selectCategory} />
      <Box component="main">
        <Container maxWidth="xl" sx={{ px: { xs: 2, md: 4 }, pb: 3 }}>
          {view.kind === 'browse' ? (
            <>
              <Box sx={{ pt: { xs: 5, md: 9 }, maxWidth: 760 }}>
                <Typography variant="overline" color="text.secondary">The everyday edit</Typography>
                <Typography variant="h1" sx={{ mt: 1 }}>{content.audience.label}'s edit</Typography>
                <Typography color="text.secondary" sx={{ maxWidth: 520, mt: 2 }}>A considered selection of new arrivals, quiet staples, and pieces made for your next plan.</Typography>
                <StorefrontSearch hint={content.audience.searchHint} onSearch={search} />
              </Box>
              <AudienceTiles tiles={content.tiles} activeAudience={activeAudience} onSelect={selectAudience} />
              <FeaturedBrands brands={content.brands} onSelect={selectBrand} />
            </>
          ) : (
            <MockResults activeAudience={activeAudience} view={view} onBack={() => setView({ kind: 'browse' })} />
          )}
        </Container>
      </Box>
      <Footer />
    </>
  )
}

export default Home
