import { createFileRoute } from '@tanstack/react-router'
import { getContentMap } from '@/api/content'

export const Route = createFileRoute('/updates/$')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const contentMap = await getContentMap()
    console.debug(decodeURIComponent(params._splat ?? ''))
  },
})

function RouteComponent() {
  const { _splat } = Route.useParams()
  return <div>{`Hello "/updates/${decodeURIComponent(_splat ?? '')}"!`}</div>
}
