import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import CssBaseline from '@mui/material/CssBaseline'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import './index.css'
import App from './App.jsx'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#db6041', dark: '#c84e31' },
    background: { default: '#f6f7f4', paper: '#ffffff' },
    text: { primary: '#202722', secondary: '#778078' },
  },
  shape: { borderRadius: 6 },
  typography: {
    fontFamily: 'Manrope, sans-serif',
    button: { textTransform: 'none', fontWeight: 700 },
  },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>,
)
