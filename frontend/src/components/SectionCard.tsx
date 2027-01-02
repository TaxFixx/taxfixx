// Install: npx shadcn@latest add card
import type { ReactNode } from 'react'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

type SectionCardProps = {
  title: string
  action?: ReactNode
  variant?: 'default' | 'muted'
  children: ReactNode
}

/**
 * Ein gerahmter Abschnitt einer Seite mit Titel und freiem Inhalt.
 * Typ: Molekül
 * State: Read-only, zeigt nur an
 * Befüllung: Daten-Props (title, variant), Slot-Props (action), children
 * Atome: Card
 * Zustände: Standard · mit Aktion · gedämpft
 * @example <SectionCard title="Kontakt" action={<Button variant="outline">Bearbeiten</Button>}>Inhalt</SectionCard>
 */
export function SectionCard({ title, action, variant = 'default', children }: SectionCardProps) {
  return (
    <Card className={variant === 'muted' ? 'border-transparent bg-muted' : undefined}>
      <CardHeader className="grid-rows-1 items-center">
        <CardTitle>
          <h2>{title}</h2>
        </CardTitle>
        {action && <CardAction className="row-span-1">{action}</CardAction>}
      </CardHeader>
      <CardContent className="text-lg">{children}</CardContent>
    </Card>
  )
}
