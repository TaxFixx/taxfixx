// Install: npx shadcn@latest add alert-dialog
import type { ReactNode } from 'react'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog'

type ConfirmDialogProps = Omit<React.ComponentProps<typeof AlertDialog>, 'children'> & {
  trigger?: ReactNode
  title: string
  description: string
  confirmLabel: string
  cancelLabel?: string
  variant?: 'default' | 'destructive'
  onConfirm: () => void
}

/**
 * Fragt nach, bevor eine Aktion ausgeführt wird, Abbrechen ist immer die sichere Wahl.
 * Typ: Organismus
 * State: Uncontrolled mit trigger oder Controlled mit open und onOpenChange
 * Befüllung: Slot-Props (trigger), Daten-Props (title, description, confirmLabel, cancelLabel, variant), Callback-Props (onConfirm)
 * Atome: AlertDialog
 * Zustände: löschen · bestätigen · Handy · mit Auslöser
 * @example
 * <ConfirmDialog trigger={<Button>Löschen</Button>} title="Foto löschen?" variant="destructive"
 *   description="Das kann nicht rückgängig gemacht werden." confirmLabel="Löschen" onConfirm={handleDelete}/>
 */
export function ConfirmDialog({
  trigger, title, description, confirmLabel, cancelLabel = 'Abbrechen', variant = 'default', onConfirm, ...dialogProps
}: ConfirmDialogProps) {
  return (
    <AlertDialog {...dialogProps}>
      {trigger && <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>}

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>{cancelLabel}</AlertDialogCancel>
          <AlertDialogAction variant={variant} onClick={onConfirm}>{confirmLabel}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
