import type { ReactNode } from 'react'

type ActionRowProps = {
  start?: ReactNode
  children: ReactNode
}

/**
 * Ordnet die Buttons am Ende eines Abschnitts: Zurück links, die Hauptaktion rechts, am Handy untereinander.
 * Typ: Molekül
 * State: Read-only, ordnet nur an
 * Befüllung: Slot-Props (start), children für die Buttons rechts
 * Atome: keine, die Buttons bringt der Aufrufer mit
 * Zustände: mit Start · ohne Start
 * @example <ActionRow start={<Button variant="outline">Zurück</Button>}><Button>Weiter</Button></ActionRow>
 */
export function ActionRow({ start, children }: ActionRowProps) {
  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
      {start}
      <div className="flex flex-col-reverse gap-3 sm:ml-auto sm:flex-row sm:items-center">{children}</div>
    </div>
  )
}
