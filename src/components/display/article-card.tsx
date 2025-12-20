import type { ContentData } from '@/types/types'
import { CardMedia, Paper } from '@mui/material'
import type { FC } from 'react'
import { StyledLink } from '../nav/styled-link'

type Props = {
  article: ContentData
}
export const ArticleCard: FC<Props> = ({
  article: { thumbnail, title, to },
}) => {
  return (
    <Paper elevation={0}>
      <CardMedia
        component={'img'}
        src={thumbnail}
        sx={{ aspectRatio: '21/10' }}
      />
      <StyledLink
        to={to}
        sx={{
          padding: 2,
          width: '100%',
          display: 'block',

          overflow: 'hidden',
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
        }}
        component={'span'}
        title={title}
      >
        {title}
      </StyledLink>
    </Paper>
  )
}
