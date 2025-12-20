import {
  Box,
  Container,
  CssBaseline,
  Divider,
  GlobalStyles,
  Stack,
  ThemeProvider,
} from '@mui/material'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { HeadContent, Outlet, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { grey } from '@mui/material/colors'
import { Theme } from '@/theme'
import { AppHeader } from '@/components/nav/app-header'
import { AppFooter } from '@/components/nav/app-footer'

const globalStyles = (
  <GlobalStyles
    styles={({ palette, alpha }) => ({
      '#app': {
        height: '100%',
        backgroundImage: `
          linear-gradient(to right, ${alpha(palette.divider, 0.07)} 1px, transparent 1px),
          linear-gradient(to bottom, ${alpha(palette.divider, 0.07)} 1px, transparent 1px)
        `,
        backgroundSize: '64px 64px',
        overflow: 'auto',
      },
    })}
  />
)

export const Route = createRootRoute({
  component: Root,
})

function Root() {
  return (
    <>
      <HeadContent />
      <ThemeProvider theme={Theme}>
        <CssBaseline />
        {globalStyles}
        <Container maxWidth="md">
          <Stack spacing={4} sx={{ minHeight: '100dvh' }}>
            <AppHeader />
            <Box sx={{ flex: 1, minHeight: 0, overflow: 'auto' }}>
              <Outlet />
            </Box>
            <Divider
              flexItem
              sx={{ borderWidth: 4, borderColor: grey['800'] }}
            />
            <AppFooter />
          </Stack>
        </Container>
      </ThemeProvider>
      <TanStackDevtools
        config={{
          position: 'bottom-right',
        }}
        plugins={[
          {
            name: 'Tanstack Router',
            render: <TanStackRouterDevtoolsPanel />,
          },
        ]}
      />
    </>
  )
}
