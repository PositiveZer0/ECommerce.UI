import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import type { FeaturedBrand } from '../../../types/storefront'

interface FeaturedBrandsProps {
  brands: FeaturedBrand[]
  onSelect: (brand: FeaturedBrand) => void
}

const FeaturedBrands = ({ brands, onSelect }: FeaturedBrandsProps) => {
  const [failedImages, setFailedImages] = useState<string[]>([])

  return (
    <Box component="section" aria-labelledby="featured-brands-heading" sx={{ mt: { xs: 7, md: 10 } }}>
      <Typography id="featured-brands-heading" variant="h2" sx={{ mb: 2.5 }}>Featured brands</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }, gap: 1.5 }}>
        {brands.map((brand) => {
          const imageFailed = failedImages.includes(brand.id)
          return (
            <ButtonBase
              key={brand.id}
              data-testid="featured-brand"
              aria-label={brand.label}
              onClick={() => onSelect(brand)}
              sx={{ position: 'relative', minHeight: { xs: 250, md: 350 }, overflow: 'hidden', alignItems: 'flex-end', justifyContent: 'flex-start', textAlign: 'left', backgroundColor: 'grey.100', '&:focus-visible': { outline: '3px solid #171717', outlineOffset: 3 }, '&:hover img, &:focus-visible img': { transform: 'scale(1.06)' } }}
            >
              {imageFailed ? <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(145deg, #e7e7e7, #b9b9b9)' }} aria-label={`${brand.label} image unavailable`} /> : (
                <Box component="img" src={brand.image} alt="" onError={() => setFailedImages((current) => [...current, brand.id])} sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 420ms ease' }} />
              )}
              <Box sx={{ position: 'relative', width: '100%', p: 2, color: '#fff', background: 'linear-gradient(transparent, rgba(0,0,0,0.64))' }}>
                <Typography fontWeight={700}>{brand.label}</Typography>
              </Box>
            </ButtonBase>
          )
        })}
      </Box>
    </Box>
  )
}

export default FeaturedBrands
