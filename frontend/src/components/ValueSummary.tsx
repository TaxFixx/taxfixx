import { ValueRow } from '@/components/ValueRow'

type ValueSummaryProps = {
  rows: { label: string; value: string }[]
  total: { label: string; value: string }
  hint?: string
}

/**
 * Zeigt mehrere Werte untereinander und darunter ihr Ergebnis.
 * Typ: Molekül
 * State: Read-only, gerechnet wird beim Aufrufer
 * Befüllung: Daten-Props (rows, total, hint)
 * Atome: ValueRow
 * Zustände: Standard · mit Hinweis
 * @example <ValueSummary rows={[{ label: 'Artikel', value: '20,00 €' }]} total={{ label: 'Summe', value: '20,00 €' }}/>
 */
export function ValueSummary({ rows, total, hint }: ValueSummaryProps) {
  return (
    <div className="flex flex-col gap-3">
      {rows.map((row) => (
        <ValueRow key={row.label} label={row.label} value={row.value} />
      ))}
      <ValueRow label={total.label} value={total.value} isTotal />
      {hint && <p className="text-base text-muted-foreground">{hint}</p>}
    </div>
  )
}
