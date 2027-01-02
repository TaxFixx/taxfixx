// Install: npx shadcn@latest add card
import type { ReactNode } from 'react'
import { Card, CardContent } from '@/components/ui/card'

type EmptyCardProps = {
  title: string
  description: string
  action?: ReactNode
}

/**
 * Steht dort, wo noch keine Einträge sind, und sagt, wie es weitergeht.
 * Typ: Molekül
 * State: Read-only, ob etwas fehlt, weiß der Aufrufer
 * Befüllung: Daten-Props (title, description), Slot-Props (action)
 * Atome: Card
 * Zustände: mit Aktion · ohne Aktion
 * @example <EmptyCard title="Noch keine Fotos" description="Laden Sie Ihr erstes Foto hoch." action={<Button>Hochladen</Button>}/>
 */
export function EmptyCard({ title, description, action }: EmptyCardProps) {
  return (
    <Card>
      <CardContent className="flex flex-col items-start gap-3">
        <h2 className="text-1xl font-semibold">{title}</h2>
        <p className="text-lg text-muted-foreground">{description}</p>
        {action}
      </CardContent>
    </Card>
  )
}
