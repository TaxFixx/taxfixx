import { useQuery } from '@tanstack/react-query'
import type { Erklaerung } from '@/models/erklaerung'
import { mockErklaerungen } from '@/mocks/erklaerungen'

// FEATURE: Logik und Daten für "Meine Erklärungen".
export default function ErklaerungenFeature() {
  const { data, isPending, isError} = useQuery({
    queryKey: ['erklaerungen'],
    queryFn: async (): Promise<Erklaerung[]> => {
      return mockErklaerungen
    },
  })

  if (isPending) {
    return <p>Lade...</p>
  }

  if (isError) {
    return <p>Fehler beim Laden der Erklärungen.</p>
  }
  if(data.length === 0) {
    return <p>Sie haben noch keine Erklärungen.</p>

  }
  return <p>Sie haben {data?.length} Erklärungen</p>
}
