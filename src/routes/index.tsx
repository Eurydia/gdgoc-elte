import {
  Box,
  CardMedia,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import { grey } from '@mui/material/colors'
import { createFileRoute } from '@tanstack/react-router'
import type { ContentData } from '@/types/types'
import { SlideShow } from '@/components/display/slideshow'
import { StyledLink } from '@/components/nav/styled-link'
import { getContentMap } from '@/api/content'

export const Route = createFileRoute('/')({
  component: App,
  head: () => ({ meta: [{ title: `Home | ${sitename}` }] }),
  loader: async () => {
    const contentMap = await getContentMap()
    const sortedItems = ([...Object.values(contentMap)] as Array<ContentData>)
      .filter((a) => a.path.length > 1)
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

    const updatedBlogs = sortedItems.filter(
      ({ path }) => path.at(0) === 'updates',
    )
    return {
      highlightItems: sortedItems.slice(0, 4),
      updateBlogs: {
        main: updatedBlogs.at(0),
        secondary: updatedBlogs.slice(0, 2),
      },
    }
  },
})

function App() {
  const {
    highlightItems,
    updateBlogs: { main, secondary },
  } = Route.useLoaderData()

  return (
    <Stack
      spacing={8}
      divider={
        <Divider flexItem sx={{ borderWidth: 4, borderColor: grey['800'] }} />
      }
    >
      <Stack spacing={2}>
        <Typography variant="h2">Recent</Typography>
        <SlideShow items={highlightItems} />
      </Stack>
      <Stack spacing={4} sx={{ paddingBottom: 2 }}>
        <StyledLink to="/updates" variant="h2">
          Updates
        </StyledLink>
        <Stack padding={2} spacing={2}>
          <Box>
            <Paper
              elevation={0}
              sx={{
                overflow: 'hidden',
                borderRadius: 4,
              }}
            >
              <CardMedia
                component={'img'}
                src={main?.thumbnail}
                sx={{ aspectRatio: '21/10' }}
                loading="lazy"
              />
              <StyledLink
                to={'/updates/$'}
                params={{
                  _splat: `${encodeURIComponent(main?.title ?? '')}.html`,
                }}
                sx={{
                  padding: 3,
                  display: 'block',
                }}
              >
                {main?.title}
              </StyledLink>
            </Paper>
          </Box>
          <Grid container columns={{ md: 2 }} spacing={2}>
            {secondary.map(({ thumbnail, title }, i) => {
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
      </Stack>
    </Stack>
  )
}
