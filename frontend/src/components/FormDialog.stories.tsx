import preview from '../../.storybook/preview'
import { expect, screen, waitFor } from 'storybook/test'
import { ActionRow } from '@/components/ActionRow'
import { FormDialog } from '@/components/FormDialog'
import { FormField } from '@/components/FormField'
import { Button } from '@/components/ui/button'

const meta = preview.meta({
  title: 'Organisms/FormDialog',
  component: FormDialog,
  args: {
    defaultOpen: true,
    title: 'Name ändern',
    description: 'So sprechen wir Sie in der App an.',
    children: (
      <form className="flex flex-col gap-6">
        <FormField id="name" label="Name" defaultValue="Mia Gruber" />
        <ActionRow><Button type="button">Speichern</Button></ActionRow>
      </form>
    ),
  },
  argTypes: {
    trigger: { control: false },
    children: { control: false },
    open: { control: false },
    defaultOpen: { control: false },
  },
  parameters: { frame: { width: 800, height: 480 } },
  globals: { viewport: { value: 'desktop' } },
})

export const Playground = meta.story()

export const Phone = meta.story({
  parameters: { frame: { width: 390, height: 560 } },
  globals: { viewport: { value: 'phone' } },
})

export const WithTrigger = meta.story({
  args: { defaultOpen: false, trigger: <Button variant="outline">Name ändern</Button> },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Name ändern' }))
    const dialog = await screen.findByRole('dialog', { name: 'Name ändern' })
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  },
})
