import { Stack, Toolbar } from '@mui/material'
import type { FC } from 'react'
import { StyledLink } from './styled-link'

export const AppMainNav: FC = () => {
  return (
    <Toolbar sx={{ justifyContent: 'space-between' }}>
      <StyledLink to="/">Home</StyledLink>
      <Stack direction={'row'} spacing={2} useFlexGap flexWrap={'wrap'}>
        <StyledLink to="/">News</StyledLink>
        <StyledLink to="/">About</StyledLink>
      </Stack>
    </Toolbar>
  )
}
