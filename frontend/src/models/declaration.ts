
import {z} from 'zod'

export const declarationSchema = z.object({
  id: z.number(),
  year: z.number(),
})

export type Declaration = z.infer<typeof declarationSchema>

export const declarationListSchema = z.array(declarationSchema)