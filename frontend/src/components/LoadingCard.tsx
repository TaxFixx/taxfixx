// Install: npx shadcn@latest add card skeleton
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

const LINE_WIDTHS = ['w-full', 'w-4/5', 'w-11/12']

type LoadingCardProps = {
  label: string
  lines?: number
}

/**
 * Hält den Platz eines Inhalts frei, solange er noch lädt.
 * Typ: Molekül
 * State: Read-only, ob geladen wird, weiß der Aufrufer
 * Befüllung: Daten-Props (label für Screenreader, lines)
 * Atome: Card, Skeleton
 * Zustände: lädt · lädt mit vielen Zeilen
 * @example <LoadingCard label="Fotos werden geladen"/>
 */
export function LoadingCard({ label, lines = 3 }: LoadingCardProps) {
  return (
    <Card role="status">
      <CardContent className="flex flex-col gap-3">
        <span className="sr-only">{label}</span>
        <Skeleton className="mb-1 h-6 w-2/5" />
        {Array.from({ length: lines }, (_, index) => (
          <Skeleton key={index} className={`h-2.5 ${LINE_WIDTHS[index % LINE_WIDTHS.length]}`} />
        ))}
      </CardContent>
    </Card>
  )
}
