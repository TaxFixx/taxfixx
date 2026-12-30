import { useQuery } from '@tanstack/react-query'
import type { Erklaerung } from '@/models/erklaerung'
import { mockErklaerungen } from '@/mocks/erklaerungen'

export function useErklaerungen() {
  return useQuery({
    queryKey: ['erklaerungen'],
    queryFn: async (): Promise<Erklaerung[]> => {
      return mockErklaerungen
    },
  })
}