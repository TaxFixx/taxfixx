import { useErklaerungen } from './useErklaerungen'

// FEATURE: Logik und Daten für "Meine Erklärungen".
export default function ErklaerungenFeature() {
  const { data, isPending, isError } = useErklaerungen()

  if (isPending) {
    return <p>Lade...</p>
  }

  if (isError) {
    return <p>Fehler beim Laden der Erklärungen.</p>
  }

  if (data.length === 0) {
    return <p>Sie haben noch keine Erklärungen.</p>
  }

  return <p>Sie haben {data.length} Erklärungen</p>
}
