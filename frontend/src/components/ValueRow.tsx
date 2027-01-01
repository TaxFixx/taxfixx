import type { ReactNode } from 'react'
import { cn } from 'cn'

type ValueRowProps = {
  label: string
  value: string
  tone?: 'default' | 'muted' | 'error'
  isTotal?: boolean
  action?: ReactNode
}

/**
 * Eine Zeile mit einer Bezeichnung links und ihrem Wert rechts.
 * Typ: Molekül
 * State: Read-only, zeigt nur an
 * Befüllung: Daten-Props (label, value, tone, isTotal), Slot-Props (action)
 * Atome: keine, die Aktion bringt der Aufrufer mit
 * Zustände: Standard · mit Aktion · fehlt · noch offen · Summe
 * @example <ValueRow label="Versand" value="4,90 €" action={<Button variant="ghost">Ändern</Button>}/>
 */
export function ValueRow({ label, value, tone = 'default', isTotal = false, action }: ValueRowProps) {
  return (
    <div className="flex items-center gap-4">
      <span className={cn('flex-1 text-lg', isTotal && 'text-xl font-semibold')}>{label}</span>
      <span
        className={cn(
          'text-right text-xl font-semibold',
          tone === 'muted' && 'text-muted-foreground',
          tone === 'error' && 'text-destructive',
        )}
      >
        {tone === 'error' && '! '}
        {value}
      </span>
      {action}
    </div>
  )
}
