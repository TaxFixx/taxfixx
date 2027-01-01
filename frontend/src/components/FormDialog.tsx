// Install: npx shadcn@latest add dialog use-mobile
import type { ReactNode } from 'react'
import { BottomSheet } from '@/components/BottomSheet'
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
} from '@/components/ui/dialog'
import { useIsMobile } from '@/hooks/use-mobile'

type FormDialogProps = {
  trigger?: ReactNode
  title: string
  description?: string
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children: ReactNode
}

/**
 * Der Rahmen um ein Formular: am Desktop ein Dialog in der Mitte, am Handy ein Panel von unten.
 * Typ: Organismus
 * State: Uncontrolled mit trigger oder Controlled mit open und onOpenChange
 * Befüllung: Slot-Props (trigger), Daten-Props (title, description), children für das Formular
 * Atome: Dialog, am Handy BottomSheet
 * Zustände: Desktop · Handy · mit Auslöser
 * @example <FormDialog trigger={<Button>Neu</Button>} title="Neues Album"><form>…</form></FormDialog>
 */
export function FormDialog({ trigger, title, description, children, ...dialogProps }: FormDialogProps) {
  const isMobile = useIsMobile()

  if (isMobile) {
    return (
      <BottomSheet trigger={trigger} title={title} description={description} {...dialogProps}>
        {children}
      </BottomSheet>
    )
  }
  return (
    <Dialog {...dialogProps}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}

      <DialogContent {...(!description && { 'aria-describedby': undefined })}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  )
}
