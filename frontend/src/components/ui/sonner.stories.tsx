import preview from '../../../.storybook/preview'
import { toCopyableCall } from '../../../.storybook/copyable-call'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Toaster } from '@/components/ui/sonner'

const meta = preview.meta({
  title: 'Atoms/Toaster',
  component: Toaster,
  parameters: {
    docs: {
      description: { component: 'Zeigt kurze Meldungen am Rand, die von selbst verschwinden. Toaster steht einmal in der App, danach ruft ihr überall toast.success(…) oder toast.error(…) auf.' },
      // toast ist eine Funktion, Storybook nimmt nur die Importe von Komponenten auf
      source: { transform: (code: string) => `import { toast } from 'sonner';\n${toCopyableCall(code)}` },
    },
  },
  args: { position: 'bottom-center' },
  argTypes: { position: { control: 'select', options: ['bottom-center', 'bottom-right', 'top-center', 'top-right'] } },
})

export const Playground = meta.story({
  parameters: { frame: { height: 240 } },
  render: (args) => (
    <>
      <Button onClick={() => toast.success('Ihre Änderung ist gespeichert.')}>Meldung zeigen</Button>
      <Toaster {...args} />
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Meldung zeigen' }))
  },
})

export const Error = meta.story({
  parameters: { frame: { height: 240 } },
  render: (args) => (
    <>
      <Button variant="outline" onClick={() => toast.error('Speichern fehlgeschlagen.')}>Fehler zeigen</Button>
      <Toaster {...args} />
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Fehler zeigen' }))
  },
})
