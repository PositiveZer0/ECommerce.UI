import CloseIcon from '@mui/icons-material/Close'
import MenuIcon from '@mui/icons-material/Menu'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import AppBar from '@mui/material/AppBar'
import Badge from '@mui/material/Badge'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import Stack from '@mui/material/Stack'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import type { AudienceId, ShoppingAudience, StorefrontCategory } from '../../types/storefront'
import { useCart } from '../../utils/cardContext'

interface NavbarProps {
  audiences: ShoppingAudience[]
  categories: StorefrontCategory[]
  activeAudience: AudienceId
  onAudienceChange: (audienceId: AudienceId) => void
  onCategorySelect: (category: StorefrontCategory) => void
}

const Navbar = ({ audiences, categories, activeAudience, onAudienceChange, onCategorySelect }: NavbarProps) => {
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { items } = useCart()

  const selectAudience = (audienceId: AudienceId) => {
    onAudienceChange(audienceId)
    setMenuOpen(false)
  }

  const selectCategory = (category: StorefrontCategory) => {
    onCategorySelect(category)
    setMenuOpen(false)
  }

  return (
    <AppBar position="sticky" color="transparent" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider', backdropFilter: 'blur(10px)' }}>
      <Toolbar sx={{ position: 'relative', minHeight: { xs: 64, md: 72 }, px: { xs: 2, md: 4 }, gap: 2 }}>
        <Typography component="span" sx={{ fontSize: { xs: '1rem', md: '1.15rem' }, fontWeight: 800, letterSpacing: '-0.06em', mr: { xs: 0, md: 2 } }}>
          EDIT.
        </Typography>

        <Stack direction="row" spacing={0.25} sx={{ display: { xs: 'none', md: 'flex' } }} aria-label="Shop by audience">
          {audiences.map((audience) => (
            <Button
              key={audience.id}
              aria-pressed={activeAudience === audience.id}
              color="inherit"
              onClick={() => onAudienceChange(audience.id)}
              sx={{ minWidth: 0, px: 1.15, color: activeAudience === audience.id ? 'text.primary' : 'text.secondary', '&[aria-pressed="true"]': { textDecoration: 'underline', textUnderlineOffset: 5 } }}
            >
              {audience.label}
            </Button>
          ))}
        </Stack>

        <Stack direction="row" spacing={0.25} sx={{ display: { xs: 'none', lg: 'flex' }, ml: 1 }} aria-label="Shop by category">
          {categories.map((category) => (
            <Button key={category.id} color="inherit" onClick={() => selectCategory(category)} sx={{ minWidth: 0, px: 1.05, color: 'text.secondary' }}>
              {category.label}
            </Button>
          ))}
        </Stack>

        <Box sx={{ position: 'absolute', right: 8, top: 12, display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <IconButton aria-label="Open navigation menu" onClick={() => setMenuOpen(true)} sx={{ display: { xs: 'inline-flex', lg: 'none' } }}>
            <MenuIcon />
          </IconButton>
          <Badge badgeContent={items.length} color="secondary" overlap="circular">
            <IconButton aria-label="Open shopping bag" onClick={() => setCartOpen(true)}>
              <ShoppingBagOutlinedIcon />
            </IconButton>
          </Badge>
        </Box>
      </Toolbar>

      <Drawer anchor="right" open={menuOpen} onClose={() => setMenuOpen(false)}>
        <Box sx={{ width: 300, p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography fontWeight={700}>Browse</Typography>
            <IconButton aria-label="Close navigation menu" onClick={() => setMenuOpen(false)}><CloseIcon /></IconButton>
          </Box>
          <Typography variant="overline" color="text.secondary">Audience</Typography>
          <Stack spacing={0.5} sx={{ mb: 3 }}>
            {audiences.map((audience) => (
              <Button key={audience.id} aria-pressed={activeAudience === audience.id} color="inherit" onClick={() => selectAudience(audience.id)} sx={{ justifyContent: 'flex-start' }}>
                {audience.label}
              </Button>
            ))}
          </Stack>
          <Typography variant="overline" color="text.secondary">Categories</Typography>
          <Stack spacing={0.5}>
            {categories.map((category) => (
              <Button key={category.id} color="inherit" onClick={() => selectCategory(category)} sx={{ justifyContent: 'flex-start' }}>
                {category.label}
              </Button>
            ))}
          </Stack>
        </Box>
      </Drawer>

      <Drawer anchor="right" open={cartOpen} onClose={() => setCartOpen(false)}>
        <Box sx={{ width: { xs: 300, sm: 380 }, p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6">Your bag</Typography>
            <IconButton aria-label="Close shopping bag" onClick={() => setCartOpen(false)}><CloseIcon /></IconButton>
          </Box>
          <List disablePadding>
            {items.length === 0 ? <Typography color="text.secondary" sx={{ py: 3 }}>Your bag is empty.</Typography> : items.map((item, index) => (
              <ListItem key={`${item.id}-${index}`} divider disableGutters>
                <ListItemText primary={item.title} secondary={`$${item.price.toFixed(2)}`} />
              </ListItem>
            ))}
          </List>
          <Button fullWidth variant="contained" disabled={items.length === 0} sx={{ mt: 3 }}>Checkout</Button>
        </Box>
      </Drawer>
    </AppBar>
  )
}

export default Navbar
