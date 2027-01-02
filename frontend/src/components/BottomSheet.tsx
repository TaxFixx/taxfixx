// Install: npx shadcn@latest add drawer
import type { ReactNode } from 'react'
import {
  Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger,
} from '@/components/ui/drawer'

type BottomSheetProps = {
  trigger?: ReactNode
  title: string
  description?: string
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children: ReactNode
}

/**
 * Ein Panel vom unteren Rand für Auswahl oder Details am Handy, es lässt sich nach unten wegziehen.
 * Typ: Organismus
 * State: Uncontrolled mit trigger oder Controlled mit open und onOpenChange
 * Befüllung: Slot-Props (trigger), Daten-Props (title, description), children für den Inhalt
 * Atome: Drawer
 * Zustände: offen · langer Inhalt · mit Auslöser
 * @example <BottomSheet trigger={<Button>Details</Button>} title="Details">Inhalt</BottomSheet>
 */
export function BottomSheet({ trigger, title, description, children, ...drawerProps }: BottomSheetProps) {
  return (
    <Drawer {...drawerProps}>
      {trigger && <DrawerTrigger asChild>{trigger}</DrawerTrigger>}

      <DrawerContent {...(!description && { 'aria-describedby': undefined })}>
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
          {description && <DrawerDescription>{description}</DrawerDescription>}
        </DrawerHeader>
        {/* tabIndex: langer Inhalt lässt sich so auch mit der Tastatur scrollen */}
        <div
          tabIndex={0}
          className="overflow-y-auto px-6 pt-1 pb-6 outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset"
        >
          {children}
        </div>
      </DrawerContent>
    </Drawer>
  )
}
