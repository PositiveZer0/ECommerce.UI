import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import type { AudienceId, DiscoveryViewState } from '../../../types/storefront'
import { audiences } from '../../../data/storefront'
import EmptyState from './EmptyState'

interface MockResultsProps {
  activeAudience: AudienceId
  view: Exclude<DiscoveryViewState, { kind: 'browse' }>
  onBack: () => void
}

const MockResults = ({ activeAudience, view, onBack }: MockResultsProps) => {
  if (view.kind === 'empty-results') return <EmptyState sourceLabel={view.sourceLabel} onBack={onBack} />

  const heading = view.kind === 'search-results'
    ? `Search results for "${view.query}"`
    : view.kind === 'category-results'
      ? `${view.category.label} for ${audiences.find((audience) => audience.id === activeAudience)?.label}`
      : view.brand.resultLabel

  return (
    <Box component="section" aria-live="polite" sx={{ py: { xs: 5, md: 8 } }}>
      <Button onClick={onBack} variant="text" sx={{ mb: 2, px: 0 }}>Back to browsing</Button>
      <Typography variant="h2">{heading}</Typography>
      <Typography color="text.secondary" sx={{ mt: 1 }}>{audiences.find((audience) => audience.id === activeAudience)?.label}</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 2, mt: 4 }}>
        {view.items.map((item) => (
          <Box key={item.id} sx={{ border: 1, borderColor: 'divider', minHeight: 280, display: 'flex', flexDirection: 'column' }}>
            <Box component="img" src={item.image} alt={item.title} sx={{ height: 190, width: '100%', objectFit: 'cover', backgroundColor: 'grey.100' }} />
            <Box sx={{ p: 2 }}>
              <Typography fontWeight={700}>{item.title}</Typography>
              <Typography variant="body2" color="text.secondary">{item.description}</Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}

export default MockResults
