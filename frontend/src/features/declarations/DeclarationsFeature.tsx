import { useDeclarations } from './useDeclarations'

// FEATURE: Logik und Daten für "Meine Erklärungen".
export default function DeclarationsFeature() {
  const { data, isPending, isError } = useDeclarations()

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
