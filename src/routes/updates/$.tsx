import { createFileRoute, notFound } from '@tanstack/react-router'
import { Box } from '@mui/material'
import { getArticleContent, getContentMap } from '@/api/content'

export const Route = createFileRoute('/updates/$')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const contentMap = await getContentMap()
    const path = decodeURIComponent(params._splat ?? '')
    const curr = contentMap[`updates/${path}`]

    if (curr === undefined) {
      throw notFound()
    }

    const content = await getArticleContent(curr.path)
    if (!content) {
      throw notFound()
    }
    return { content }
  },
})

function RouteComponent() {
  const { content } = Route.useLoaderData()
  return (
    <Box component={'div'} dangerouslySetInnerHTML={{ __html: content }}></Box>
  )
}
