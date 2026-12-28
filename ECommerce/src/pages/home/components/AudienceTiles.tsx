import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import type { AudienceId, LandingVisualTile } from '../../../types/storefront'

interface AudienceTilesProps {
  tiles: LandingVisualTile[]
  activeAudience: AudienceId
  onSelect: (audienceId: AudienceId) => void
}

const AudienceTiles = ({ tiles, activeAudience, onSelect }: AudienceTilesProps) => {
  const [failedImages, setFailedImages] = useState<string[]>([])

  return (
    <Box component="section" aria-label="Shop by audience" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 1.5, mt: 5 }}>
      {tiles.map((tile) => {
        const imageFailed = failedImages.includes(tile.id)
        return (
          <ButtonBase
            key={tile.id}
            aria-label={`Shop ${tile.title}`}
            aria-pressed={activeAudience === tile.audienceId}
            onClick={() => onSelect(tile.audienceId)}
            sx={{ position: 'relative', minHeight: { xs: 390, md: 500 }, overflow: 'hidden', textAlign: 'left', alignItems: 'flex-end', justifyContent: 'flex-start', backgroundColor: '#efefef', '&:focus-visible': { outline: '3px solid #171717', outlineOffset: 3 }, '&:hover img, &[aria-pressed="true"] img': { transform: 'scale(1.045)' } }}
          >
            {imageFailed ? (
              <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(145deg, #eee8e2, #b9b0aa)' }} aria-label={`${tile.title} image unavailable`} />
            ) : (
              <Box component="img" src={tile.image} alt="" onError={() => setFailedImages((current) => [...current, tile.id])} sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 360ms ease' }} />
            )}
            <Box sx={{ position: 'relative', zIndex: 1, width: '100%', p: 3, color: '#fff', background: 'linear-gradient(transparent, rgba(0,0,0,0.58))' }}>
              <Typography variant="h4" fontWeight={700}>{tile.title}</Typography>
              <Typography>{tile.subtitle}</Typography>
            </Box>
          </ButtonBase>
        )
      })}
    </Box>
  )
}

export default AudienceTiles
