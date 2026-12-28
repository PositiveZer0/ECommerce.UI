import SearchIcon from '@mui/icons-material/Search'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import { useState } from 'react'
import type { FormEvent } from 'react'

interface StorefrontSearchProps {
  hint: string
  onSearch: (query: string) => boolean
}

const StorefrontSearch = ({ hint, onSearch }: StorefrontSearchProps) => {
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const succeeded = onSearch(query)
    setError(succeeded ? '' : 'Enter a search term.')
  }

  return (
    <Box component="form" onSubmit={submit} sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1, mt: 4, width: '100%', maxWidth: 700 }}>
      <TextField fullWidth sx={{ minWidth: 0 }} label="Search fashion" placeholder={hint} value={query} onChange={(event) => setQuery(event.target.value)} error={Boolean(error)} helperText={error || `Browsing ${hint.toLowerCase()}`} />
      <Button type="submit" variant="contained" aria-label="Search" sx={{ minWidth: { xs: 56, sm: 112 }, width: { xs: '100%', sm: 'auto' }, py: { xs: 1.25, sm: 0 } }}><SearchIcon sx={{ display: { sm: 'none' } }} /><Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>Search</Box></Button>
    </Box>
  )
}

export default StorefrontSearch
