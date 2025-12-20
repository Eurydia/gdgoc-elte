import { Divider, Stack, Typography } from '@mui/material'
import { grey } from '@mui/material/colors'
import { createFileRoute } from '@tanstack/react-router'
import type { ContentData } from '@/types/types'
import { SlideShow } from '@/components/display/slideshow'

export const Route = createFileRoute('/')({
  component: App,
  head: () => ({ meta: [{ title: `${sitename} | Home` }] }),
  loader: ({ context: { contentMap } }) => {
    const recentItems: Array<ContentData> = [...Object.values(contentMap)]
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
      .slice(0, 4)
    return { recentItems }
  },
})

function App() {
  const { recentItems } = Route.useLoaderData()
  console.debug(recentItems)
  return (
    <Stack
      spacing={8}
      divider={
        <Divider flexItem sx={{ borderWidth: 4, borderColor: grey['A700'] }} />
      }
    >
      <Stack spacing={2}>
        <Typography variant="h2">Recent</Typography>
        <SlideShow items={recentItems} />
      </Stack>
      {/* <Stack spacing={2}>
        <Typography variant="h2">Updates</Typography>
        <Paper elevation={0}>
          <CardMedia
            component={'img'}
            src={faker.image.url()}
            sx={{ aspectRatio: '21/10' }}
            loading="lazy"
          />
          <StyledLink
            to={'/updates/$'}
            sx={{
              padding: 2,
              width: '100%',
              display: 'block',

              overflow: 'hidden',
              whiteSpace: 'nowrap',
              textOverflow: 'ellipsis',
            }}
            component={'span'}
            title={faker.lorem.lines(1)}
          >
            {faker.lorem.lines(1)}
          </StyledLink>
        </Paper>
        <Grid
          container
          columns={{ md: 2 }}
          spacing={2}
          sx={{ alignItems: 'stretch' }}
        >
          {faker.helpers
            .multiple(
              () => ({
                thumbnail: faker.image.url(),
                title: faker.lorem.lines(1),
                to: '/',
              }),
              { count: 2 },
            )
            .map(({ thumbnail, title, to }, i) => {
              return (
                <Grid size={1} key={i} display={'flex'}>
                  <Paper elevation={0}>
                    <CardMedia
                      component={'img'}
                      src={thumbnail}
                      sx={{ aspectRatio: '21/10' }}
                      loading="lazy"
                    />
                    <StyledLink
                      to={to}
                      sx={{
                        padding: 2,
                        width: '100%',
                        display: 'block',
                      }}
                      component={'span'}
                      title={title}
                    >
                      {title}
                    </StyledLink>
                  </Paper>
                </Grid>
              )
            })}
        </Grid>
      </Stack> */}
    </Stack>
  )
}
