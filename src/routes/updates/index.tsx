import { CardMedia, Grid, Paper, Stack } from '@mui/material'
import { createFileRoute } from '@tanstack/react-router'
import type { ContentData } from '@/types/types'
import { StyledLink } from '@/components/nav/styled-link'
import { getContentMap } from '@/api/content'

export const Route = createFileRoute('/updates/')({
  component: RouteComponent,
  head: () => ({ meta: [{ title: `Updates | ${sitename}` }] }),
  loader: async () => {
    const contentMap = await getContentMap()
    const items = ([...Object.values(contentMap)] as Array<ContentData>)
      .filter((a) => a.path.length > 1 && a.path.at(0) === 'updates')
      .toSorted((a, b) => {
        const da = new Date(a.created)
        const db = new Date(b.created)
        if (da > db) {
          return -1
        }
        if (da < db) {
          return 1
        }
        return 0
      })
    return { items }
  },
})

function RouteComponent() {
  const { items } = Route.useLoaderData()
  return (
    <Stack spacing={4} sx={{ paddingBottom: 2 }}>
      <StyledLink to="/updates" variant="h2">
        Updates
      </StyledLink>
      <Grid container columns={{ md: 2 }} spacing={2}>
        {items.map(({ thumbnail, title }, i) => {
          return (
            <Grid size={1} key={i}>
              <Paper
                elevation={0}
                sx={{
                  overflow: 'hidden',
                  borderRadius: 4,
                }}
              >
                <CardMedia
                  component={'img'}
                  src={thumbnail}
                  sx={{ aspectRatio: '21/10' }}
                  loading="lazy"
                />
                <StyledLink
                  to={'/updates/$'}
                  params={{ _splat: `${encodeURIComponent(title)}.html` }}
                  sx={{
                    padding: 3,
                    display: 'block',
                  }}
                >
                  {title}
                </StyledLink>
              </Paper>
            </Grid>
          )
        })}
      </Grid>
    </Stack>
  )
}
