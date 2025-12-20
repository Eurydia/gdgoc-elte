import { createFileRoute, notFound } from '@tanstack/react-router'
import { getArticleContent, getContentMap } from '@/api/content'

export const Route = createFileRoute('/about')({
  component: RouteComponent,
  loader: async () => {
    const contentMap = await getContentMap()

    const curr = contentMap['about.html']
    if (curr === undefined) {
      throw notFound()
    }
    console.debug(curr.path)
    const content = await getArticleContent(curr.path)
    console.debug(content)
    if (!content) {
      throw notFound()
    }
    return { content }
  },
})

function RouteComponent() {
  const { content } = Route.useLoaderData()
  return <div dangerouslySetInnerHTML={{ __html: content }}></div>
}
