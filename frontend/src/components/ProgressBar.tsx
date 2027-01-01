// Install: npx shadcn@latest add progress
import { Progress } from '@/components/ui/progress'

type ProgressBarProps = {
  label: string
  value: number
  valueLabel?: string
}

/**
 * Ein Balken mit Beschriftung, der zeigt, wie viel schon geschafft ist.
 * Typ: Molekül
 * State: Read-only, den Wert von 0 bis 100 kennt der Aufrufer
 * Befüllung: Daten-Props (label, value, valueLabel)
 * Atome: Progress
 * Zustände: leer · teilweise · voll
 * @example <ProgressBar label="Schritt 3 von 6" value={50} valueLabel="50 % erledigt"/>
 */
export function ProgressBar({ label, value, valueLabel }: ProgressBarProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between gap-4 text-base text-muted-foreground">
        <span>{label}</span>
        {valueLabel && <span>{valueLabel}</span>}
      </div>
      <Progress value={value} aria-label={label} />
    </div>
  )
}
