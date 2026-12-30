import ErklaerungenFeature from '@/features/erklaerungen/ErklaerungenFeature'

// PAGE: nur der Rahmen der Seite (Titel, Platz für Inhalt). KEINE Daten hier.
//
// TODO (Jovana): Zeige den Titel "Meine Erklärungen" an und binde darunter
// das Feature ein. Tipp: Eine Komponente gibt immer genau ein Element zurück,
// also brauchst du einen umschließenden Container (z. B. <main>).
export default function ErklaerungenPage() {
  return (
    <main>
      <h1>Meine Erklärungen</h1>
      <ErklaerungenFeature />
   </main>
  )
}
