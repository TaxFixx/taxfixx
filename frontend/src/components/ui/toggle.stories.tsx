import preview from '../../../.storybook/preview'
import { Toggle } from '@/components/ui/toggle'

const meta = preview.meta({
  title: 'Atoms/Toggle',
  component: Toggle,
  parameters: { docs: { description: { component: 'Ein Knopf, der an oder aus ist.' } } },
  args: { children: 'Details', defaultPressed: true, disabled: false },
  argTypes: { children: { control: 'text' }, disabled: { control: 'boolean' }, asChild: { table: { disable: true } } },
})

export const Playground = meta.story()

export const Off = meta.story({ args: { defaultPressed: false } })

export const Disabled = meta.story({ args: { defaultPressed: false, disabled: true } })
