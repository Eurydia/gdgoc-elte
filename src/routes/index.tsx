import { SlideShow } from '@/components/display/slideshow'
import { StyledLink } from '@/components/nav/styled-link'
import { faker } from '@faker-js/faker'
import {
  CardMedia,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import { grey } from '@mui/material/colors'
import { createFileRoute } from '@tanstack/react-router'
export const Route = createFileRoute('/')({
  component: App,
  head: () => ({ meta: [{ title: 'GDGoC ELTE' }] }),
})

function App() {
  return (
    <Stack
      spacing={8}
      divider={
        <Divider flexItem sx={{ borderWidth: 4, borderColor: grey['A700'] }} />
      }
    >
      <Stack spacing={2}>
        <Typography variant="h2">Recent</Typography>
        <SlideShow
          items={faker.helpers.multiple(() => ({
            thumbnail: faker.image.url(),
            title: faker.lorem.lines(3),
            to: '/',
          }))}
        />
      </Stack>
      <Stack spacing={2}>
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
      </Stack>
    </Stack>
  )
}
