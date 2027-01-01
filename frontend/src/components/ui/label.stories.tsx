import preview from '../../../.storybook/preview'
import { Label } from '@/components/ui/label'

const meta = preview.meta({
  title: 'Atoms/Label',
  component: Label,
  parameters: { docs: { description: { component: 'Die Beschriftung eines Feldes. htmlFor nennt die id des Feldes.' } } },
  args: { children: 'Betriebseinnahmen' },
  argTypes: { children: { control: 'text' }, asChild: { table: { disable: true } } },
})

export const Playground = meta.story()
