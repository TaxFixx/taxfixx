import preview from '../../.storybook/preview'
import { Button } from '@/components/ui/button'
import { ActionRow } from '@/components/ActionRow'

const meta = preview.meta({
  title: 'Molecules/ActionRow',
  component: ActionRow,
  args: {
    start: <Button variant="outline">Zurück</Button>,
    children: <><Button variant="outline">Speichern</Button><Button>Weiter</Button></>,
  },
  argTypes: { start: { control: false }, children: { control: false } },
})

export const Playground = meta.story()

export const WithoutStart = meta.story({ args: { start: undefined } })
