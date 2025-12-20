import {
  Container,
  CssBaseline,
  GlobalStyles,
  ThemeProvider,
} from '@mui/material'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { HeadContent, Outlet, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { Theme } from '@/theme'
import { AppMainNav } from '@/components/nav/app-main-nav'
import { ContentMapSchema } from '@/types/types'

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
  beforeLoad: async () => {
    const url = new URL('/content/content-map.json', import.meta.url)
    const resp = await fetch(url, { headers: { Accept: 'application/json' } })
    const contentMap = await resp
      .json()
      .then((data) => ContentMapSchema.parseAsync(data))
    return { contentMap }
  },
  component: Root,
})

function Root() {
  return (
    <>
      <HeadContent />
      <ThemeProvider theme={Theme}>
        <CssBaseline />
        {globalStyles}
        <Container maxWidth="md" sx={{ paddingY: 2 }}>
          <AppMainNav />
          <Outlet />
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
