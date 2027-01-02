// Install: npx shadcn@latest add spinner
import { CheckIcon, CircleAlertIcon } from 'lucide-react'
import { cn } from 'cn'
import { Spinner } from '@/components/ui/spinner'

type SaveStatusBarProps = {
  status: 'saving' | 'saved' | 'failed'
  label: string
}

/**
 * Eine Zeile, die sagt, ob die letzte Änderung gespeichert ist.
 * Typ: Molekül
 * State: Read-only, den Status kennt der Aufrufer
 * Befüllung: Daten-Props (status, label)
 * Atome: Spinner, Icons (lucide)
 * Zustände: gespeichert · speichert gerade · fehlgeschlagen
 * @example <SaveStatusBar status="saved" label="Gespeichert um 14:32"/>
 */
export function SaveStatusBar({ status, label }: SaveStatusBarProps) {
  return (
    <p
      role="status"
      className={cn(
        'flex items-center gap-2 text-base text-muted-foreground [&_svg]:size-4 [&_svg]:shrink-0',
        status === 'saved' && 'text-status-success',
        status === 'failed' && 'text-destructive',
      )}
    >
      {status === 'saving' && <Spinner role="presentation" aria-hidden />}
      {status === 'saved' && <CheckIcon aria-hidden />}
      {status === 'failed' && <CircleAlertIcon aria-hidden />}
      {label}
    </p>
  )
}
