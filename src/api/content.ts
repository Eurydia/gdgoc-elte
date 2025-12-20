import { ContentMapSchema } from '@/types/types'

export const getContentMap = async () => {
  const url = new URL('/content/content-map.json', import.meta.url)
  const resp = await fetch(url, { headers: { Accept: 'application/json' } })
  return await resp.json().then((data) => ContentMapSchema.parseAsync(data))
}
