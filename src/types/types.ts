import type { FileRouteTypes } from '../routeTree.gen'

export type Article = {
  thumbnail: string
  to: FileRouteTypes['to']
  title: string
}
