import { createTheme } from '@mui/material'
import { grey } from '@mui/material/colors'
import 'keen-slider/keen-slider.min.css'

export const Theme = createTheme({
  typography: {
    fontFamily: '"JetBrains Mono", monospace',
    h1: {
      fontFamily: '"Space Mono", monospace',
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontFamily: '"Space Mono", monospace',
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
  },
  colorSchemes: {
    light: {
      palette: { background: { paper: grey['100'] } },
    },
  },
})
