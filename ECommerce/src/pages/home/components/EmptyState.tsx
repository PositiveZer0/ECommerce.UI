import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'

interface EmptyStateProps {
  sourceLabel: string
  onBack: () => void
}

const EmptyState = ({ sourceLabel, onBack }: EmptyStateProps) => (
  <Box sx={{ py: { xs: 8, md: 13 }, textAlign: 'center' }}>
    <Typography variant="h2">No matches for {sourceLabel}</Typography>
    <Typography color="text.secondary" sx={{ mt: 1.5 }}>Try another category, brand, or search term.</Typography>
    <Button variant="contained" onClick={onBack} sx={{ mt: 3 }}>Back to browsing</Button>
  </Box>
)

export default EmptyState
