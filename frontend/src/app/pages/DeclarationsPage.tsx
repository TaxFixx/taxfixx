import DeclarationsFeature from '@/features/declarations/DeclarationsFeature'

// PAGE: nur der Rahmen der Seite (Titel, Platz für Inhalt). KEINE Daten hier.
//
// TODO (Jovana): Zeige den Titel "Meine Erklärungen" an und binde darunter
// das Feature ein. Tipp: Eine Komponente gibt immer genau ein Element zurück,
// also brauchst du einen umschließenden Container (z. B. <main>).
export default function DeclarationsPage() {
  return (
    <main>
      <h1>Meine Erklärungen</h1>
      <DeclarationsFeature />
   </main>
  )
}
