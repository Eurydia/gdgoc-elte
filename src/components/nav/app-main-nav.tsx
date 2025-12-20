import { OpenInNew } from '@mui/icons-material'
import { Link, Stack, Toolbar } from '@mui/material'
import { StyledLink } from './styled-link'
import type { FC } from 'react'

export const AppMainNav: FC = () => {
  return (
    <Toolbar sx={{ justifyContent: 'space-between' }} disableGutters>
      <StyledLink to="/">GDGoC ELTE</StyledLink>
      <Stack direction={'row'} spacing={4} useFlexGap flexWrap={'wrap'}>
        <StyledLink to="/updates">Updates</StyledLink>
        <StyledLink to="/about">About us</StyledLink>
        <Link
          color="textPrimary"
          href={linktreeURL}
          component={'a'}
          target="_blank"
          sx={{
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'nowrap',
            gap: 0.5,
            alignItems: 'center',
          }}
        >
          {'Linktree'}
          <OpenInNew fontSize="inherit" />
        </Link>
      </Stack>
    </Toolbar>
  )
}
