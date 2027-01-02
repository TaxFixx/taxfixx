import preview from '../../.storybook/preview'
import { expect, screen, waitFor } from 'storybook/test'
import { CheckboxField } from '@/components/CheckboxField'
import { SideSheet } from '@/components/SideSheet'
import { Button } from '@/components/ui/button'

const meta = preview.meta({
  title: 'Organisms/SideSheet',
  component: SideSheet,
  args: {
    defaultOpen: true,
    title: 'Filter',
    description: 'Welche Einträge möchten Sie sehen?',
    side: 'right',
    children: (
      <div className="flex flex-col gap-4">
        <CheckboxField id="open" label="In Bearbeitung" defaultChecked />
        <CheckboxField id="done" label="Abgeschlossen" />
      </div>
    ),
  },
  argTypes: {
    side: { control: 'select', options: ['left', 'right'] },
    trigger: { control: false },
    children: { control: false },
    open: { control: false },
    defaultOpen: { control: false },
  },
  parameters: { frame: { width: 800, height: 480 } },
  globals: { viewport: { value: 'desktop' } },
})

export const Playground = meta.story()

export const Left = meta.story({ args: { side: 'left' } })

export const WithTrigger = meta.story({
  args: { defaultOpen: false, trigger: <Button variant="outline">Filter</Button> },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Filter' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Schließen' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  },
})
