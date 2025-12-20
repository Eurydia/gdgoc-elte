import {
  RouterProvider,
  createHashHistory,
  createRouter,
} from '@tanstack/react-router'
import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { Stack, Typography } from '@mui/material'
import { routeTree } from './routeTree.gen'

const router = createRouter({
  routeTree,
  context: {},
  defaultPreload: 'intent',
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultPreloadStaleTime: 0,
  history: createHashHistory(),
  notFoundMode: 'root',
  defaultNotFoundComponent: NotFoundComponent,
  defaultPendingComponent: PendingComponent,
  defaultErrorComponent: ErrorComponent,
})

function NotFoundComponent() {
  return (
    <Stack spacing={2}>
      <Typography fontWeight={'bold'}>Page not found.</Typography>
      <Typography>
        We could not find the page you were looking for.😕
      </Typography>
    </Stack>
  )
}
function PendingComponent() {
  return (
    <Stack spacing={2} direction={'row'} useFlexGap>
      <Typography>Give us a moment while we load the page.</Typography>
    </Stack>
  )
}
function ErrorComponent() {
  return (
    <Stack spacing={2} direction={'row'} useFlexGap>
      <Typography fontWeight={'bold'}>
        Something has gone terribly wrong.
      </Typography>
      <Typography>
        <Typography>
          Please let us know about this problem, find our socials below! 👇
        </Typography>
      </Typography>
    </Stack>
  )
}

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

// Render the app
const rootElement = document.getElementById('app')
if (rootElement && !rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  )
}
