import { z } from 'zod/v4'

const ContentDataSchema = z.object({
  created: z.iso.datetime({ offset: true }),
  thumbnail: z.url(),
  title: z.string(),
  path: z.string().array(),
})

export const ContentMapSchema = z.record(
  z.string(),
  ContentDataSchema.optional(),
)

export type ContentData = z.output<typeof ContentDataSchema>
export type ContentMap = z.output<typeof ContentMapSchema>
