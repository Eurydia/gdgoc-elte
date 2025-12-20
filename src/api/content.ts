import { ContentMapSchema } from '@/types/types'

export const getContentMap = async () => {
  const url = `${import.meta.env.BASE_URL}content/content-map.json`
  const resp = await fetch(url, {
    headers: { Accept: 'application/json' },
  })
  return await resp.json().then((data) => ContentMapSchema.parseAsync(data))
}

export const getArticleContent = async (path: Array<string>) => {
  const url = `${import.meta.env.BASE_URL}content/${path.join('/')}.html`

  const resp = await fetch(url)

  const doc = new DOMParser().parseFromString(await resp.text(), 'text/html')

  return doc.body.innerHTML
}
