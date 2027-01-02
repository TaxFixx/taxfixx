import preview from '../../.storybook/preview'
import { expect, fn, screen, waitFor } from 'storybook/test'
import { ConfirmDialog } from '@/components/ConfirmDialog'
import { Button } from '@/components/ui/button'

const meta = preview.meta({
  title: 'Organisms/ConfirmDialog',
  component: ConfirmDialog,
  args: {
    defaultOpen: true,
    title: 'Erklärung 2025 löschen?',
    description: 'Die Erklärung mit E 1a-K, alle Antworten und das PDF werden gelöscht. Das kann nicht rückgängig gemacht werden.',
    confirmLabel: 'Löschen',
    cancelLabel: 'Abbrechen',
    variant: 'destructive',
    onConfirm: fn(),
  },
  argTypes: {
    variant: { control: 'select', options: ['default', 'destructive'] },
    trigger: { control: false },
    open: { control: false },
    defaultOpen: { control: false },
  },
  parameters: { frame: { width: 800, height: 400 } },
  globals: { viewport: { value: 'desktop' } },
})

export const Playground = meta.story()

export const Default = meta.story({
  args: {
    title: 'Folgeantworten löschen?',
    description: 'Mit Ihrer Änderung sind 2 Folgeantworten nicht mehr relevant. Sie werden gelöscht, wenn Sie fortfahren.',
    confirmLabel: 'Ändern und löschen',
    variant: 'default',
  },
})

export const Phone = meta.story({
  parameters: { frame: { width: 390, height: 560 } },
  globals: { viewport: { value: 'phone' } },
})

export const WithTrigger = meta.story({
  args: { defaultOpen: false, trigger: <Button variant="ghost-destructive">Löschen</Button> },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Löschen' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Abbrechen' }))
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument())
    await expect(args.onConfirm).not.toHaveBeenCalled()
    await userEvent.click(canvas.getByRole('button', { name: 'Löschen' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Löschen' }))
    await expect(args.onConfirm).toHaveBeenCalledOnce()
  },
})
