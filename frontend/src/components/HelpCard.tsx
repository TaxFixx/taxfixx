// Install: npx shadcn@latest add card
import type { ReactNode } from 'react'
import { Card } from '@/components/ui/card'

type HelpCardProps = {
  title: string
  children: ReactNode
}

/**
 * Ein ruhiger Kasten mit einer kurzen Erklärung neben oder unter dem Inhalt, zu dem sie gehört.
 * Typ: Molekül
 * State: Read-only, zeigt nur an
 * Befüllung: Daten-Props (title), children für den Text
 * Atome: Card
 * Zustände: Standard
 * @example <HelpCard title="Wo finde ich die Nummer?">Sie steht oben rechts auf dem Brief.</HelpCard>
 */
export function HelpCard({ title, children }: HelpCardProps) {
  return (
    <Card className="gap-1 border-transparent bg-muted p-4 text-base">
      <p className="font-medium">{title}</p>
      <div className="text-muted-foreground">{children}</div>
    </Card>
  )
}
