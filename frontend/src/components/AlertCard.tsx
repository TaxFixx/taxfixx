// Install: npx shadcn@latest add alert
import type { ReactNode } from 'react'
import { CircleAlertIcon, CircleCheckIcon, InfoIcon } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

const VARIANTS = {
  error: { variant: 'destructive', icon: CircleAlertIcon, role: 'alert' },
  success: { variant: 'success', icon: CircleCheckIcon, role: 'status' },
  info: { variant: 'default', icon: InfoIcon, role: 'status' },
} as const

type AlertCardProps = {
  variant: keyof typeof VARIANTS
  title: string
  children?: ReactNode
}

/**
 * Eine Meldung im Seitenfluss, die etwas Wichtiges über den Inhalt darunter sagt.
 * Typ: Molekül
 * State: Read-only, ob sie erscheint, entscheidet der Aufrufer
 * Befüllung: Daten-Props (variant, title), children für den Text
 * Atome: Alert, Icons (lucide)
 * Zustände: Fehler · Erfolg · Hinweis · nur Titel
 * @example <AlertCard variant="success" title="Alles vollständig">Sie können jetzt fortfahren.</AlertCard>
 */
export function AlertCard({ variant, title, children }: AlertCardProps) {
  const { variant: alertVariant, icon: Icon, role } = VARIANTS[variant]

  return (
    <Alert variant={alertVariant} role={role}>
      <Icon aria-hidden />
      <AlertTitle>{title}</AlertTitle>
      {children && <AlertDescription>{children}</AlertDescription>}
    </Alert>
  )
}
