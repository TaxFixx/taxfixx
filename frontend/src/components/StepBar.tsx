import { CheckIcon } from 'lucide-react'
import { cn } from 'cn'

type StepBarProps = {
  steps: string[]
  current: number
  orientation?: 'horizontal' | 'vertical'
}

/**
 * Zeigt die Schritte eines Ablaufs: welche erledigt sind, welcher gerade dran ist und welche noch kommen.
 * Typ: Molekül
 * State: Read-only, den aktuellen Schritt kennt der Aufrufer
 * Befüllung: Daten-Props (steps, current ab 1, orientation)
 * Atome: Icons (lucide)
 * Zustände: erster Schritt · mittlerer Schritt · letzter Schritt · senkrecht
 * @example <StepBar steps={['Adresse', 'Zahlung', 'Fertig']} current={2}/>
 */
export function StepBar({ steps, current, orientation = 'horizontal' }: StepBarProps) {
  const isVertical = orientation === 'vertical'

  return (
    <ol aria-label="Fortschritt" className={cn('flex gap-3', isVertical ? 'flex-col gap-4' : 'items-center')}>
      {steps.map((step, index) => {
        const position = index + 1
        const isDone = position < current
        const isCurrent = position === current

        return (
          <li key={step} aria-current={isCurrent ? 'step' : undefined} className="flex items-center gap-2">
            {!isVertical && index > 0 && <span aria-hidden className="mr-1 h-0.5 w-4 bg-border sm:w-8" />}
            <span
              className={cn(
                'flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-input text-base text-muted-foreground',
                isDone && 'border-status-success bg-status-success text-primary-foreground',
                isCurrent && 'border-primary bg-primary font-medium text-primary-foreground',
              )}
            >
              {isDone ? <CheckIcon aria-hidden className="size-4" /> : position}
            </span>
            <span
              className={cn(
                'text-lg text-muted-foreground',
                isCurrent && 'text-md font-medium text-foreground',
                // Am Handy ist waagrecht nur Platz für den Namen des aktuellen Schritts
                !isVertical && !isCurrent && 'sr-only md:not-sr-only',
              )}
            >
              {step}
              {isDone && <span className="sr-only"> (erledigt)</span>}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
