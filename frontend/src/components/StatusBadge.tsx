// Install: npx shadcn@latest add badge
import { CheckIcon, CircleAlertIcon, PencilIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const TONES = {
  progress: { variant: 'secondary', icon: PencilIcon },
  success: { variant: 'success', icon: CheckIcon },
  error: { variant: 'error', icon: CircleAlertIcon },
} as const

type StatusBadgeProps = {
  tone: keyof typeof TONES
  label: string
}

/**
 * Eine kleine Marke, die den Status eines Eintrags mit Farbe, Icon und Wort zeigt.
 * Typ: Molekül
 * State: Read-only, den Status kennt der Aufrufer
 * Befüllung: Daten-Props (tone, label)
 * Atome: Badge, Icons (lucide)
 * Zustände: in Arbeit · erledigt · Fehler
 * @example <StatusBadge tone="success" label="Fertig"/>
 */
export function StatusBadge({ tone, label }: StatusBadgeProps) {
  const { variant, icon: Icon } = TONES[tone]

  return (
    <Badge variant={variant}>
      <Icon aria-hidden />
      {label}
    </Badge>
  )
}
