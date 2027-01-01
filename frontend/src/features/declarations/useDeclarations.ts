import { useQuery } from '@tanstack/react-query'
import type { Declaration } from '@/models/declaration'
import { mockDeclarations } from '@/mocks/declarations'

export function useDeclarations() {
  return useQuery({
    queryKey: ['declarations'],
    queryFn: async (): Promise<Declaration[]> => {
      return mockDeclarations
    },
  })
}