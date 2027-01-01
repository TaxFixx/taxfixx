// Install: npx shadcn@latest add sheet
import type { ReactNode } from 'react'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'

type SideSheetProps = Omit<React.ComponentProps<typeof Sheet>, 'children'> & {
  trigger?: ReactNode
  title: string
  description?: string
  side?: 'left' | 'right'
  children: ReactNode
}

/**
 * Ein Panel von der Seitenkante für Zusatzinhalt, die Seite dahinter bleibt stehen.
 * Typ: Organismus
 * State: Uncontrolled mit trigger oder Controlled mit open und onOpenChange
 * Befüllung: Slot-Props (trigger), Daten-Props (title, description, side), children für den Inhalt
 * Atome: Sheet
 * Zustände: rechts · links · mit Auslöser
 * @example <SideSheet trigger={<Button>Filter</Button>} title="Filter">Inhalt</SideSheet>
 */
export function SideSheet({ trigger, title, description, side = 'right', children, ...sheetProps }: SideSheetProps) {
  return (
    <Sheet {...sheetProps}>
      {trigger && <SheetTrigger asChild>{trigger}</SheetTrigger>}

      <SheetContent side={side} {...(!description && { 'aria-describedby': undefined })}>
        <SheetHeader className="pb-0">
          <SheetTitle>{title}</SheetTitle>
          {description && <SheetDescription>{description}</SheetDescription>}
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-6 pt-1 pb-6">{children}</div>
      </SheetContent>
    </Sheet>
  )
}
