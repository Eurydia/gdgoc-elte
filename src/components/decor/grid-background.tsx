import { Box } from '@mui/material'
import type { FC, ReactNode } from 'react'

type Props = {
  opacity: number
  children?: ReactNode
}
export const GridBackground: FC<Props> = ({ opacity, children }) => {
  return (
    <Box
      sx={({ alpha, palette: { divider, background } }) => {
        const lineColor = alpha(divider, opacity)
        return {
          position: 'fixed',
          inset: 0,
          backgroundColor: background.default,
          backgroundImage: `
            linear-gradient(${lineColor} 1px, transparent 1px),
            linear-gradient(90deg, ${lineColor} 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          pointerEvents: 'none',
          zIndex: 0,
          transition: 'background-color 0.3s ease',
        }
      }}
    >
      {children}
    </Box>
  )
}
