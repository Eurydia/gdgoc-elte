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
    const content = await getArticleContent(curr.path)
    if (!content) {
      throw notFound()
    }
    return { content }
  },
  head: () => ({
    meta: [{ title: `${sitename} | About us` }],
  }),
})

function RouteComponent() {
  const { content } = Route.useLoaderData()
  return <div dangerouslySetInnerHTML={{ __html: content }}></div>
}
