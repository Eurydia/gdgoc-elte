import { OpenInNew } from '@mui/icons-material'
import { Link, Stack, Toolbar } from '@mui/material'
import type { FC } from 'react'
import { StyledLink } from './styled-link'

export const AppMainNav: FC = () => {
  return (
    <Toolbar sx={{ justifyContent: 'space-between' }} disableGutters>
      <StyledLink to="/">GDGoC ELTE</StyledLink>
      <Stack direction={'row'} spacing={2} useFlexGap flexWrap={'wrap'}>
        <StyledLink to="/about">About</StyledLink>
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
