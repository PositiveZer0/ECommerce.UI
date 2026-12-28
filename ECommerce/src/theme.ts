import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    mode: 'light',
    background: { default: '#ffffff', paper: '#ffffff' },
    primary: { main: '#171717', contrastText: '#ffffff' },
    secondary: { main: '#b65f48' },
    text: { primary: '#171717', secondary: '#626262' },
    divider: '#e8e8e8',
  },
  typography: {
    fontFamily: ['Inter', 'Helvetica Neue', 'Arial', 'sans-serif'].join(','),
    h1: { fontSize: 'clamp(2.3rem, 5vw, 5rem)', fontWeight: 600, letterSpacing: '-0.055em', lineHeight: 0.98 },
    h2: { fontSize: 'clamp(1.7rem, 3vw, 2.6rem)', fontWeight: 600, letterSpacing: '-0.04em' },
    button: { fontWeight: 600, letterSpacing: '0.01em', textTransform: 'none' },
  },
  shape: { borderRadius: 4 },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 2 } } },
    MuiCssBaseline: {
      styleOverrides: {
        '*, *::before, *::after': { boxSizing: 'border-box' },
        html: { scrollBehavior: 'smooth' },
        body: { minWidth: 320, backgroundColor: '#ffffff' },
      },
    },
  },
})

export default theme
