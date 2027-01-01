import preview from '../../../.storybook/preview'
import { Checkbox } from '@/components/ui/checkbox'

const meta = preview.meta({
  title: 'Atoms/Checkbox',
  component: Checkbox,
  parameters: { docs: { description: { component: 'Das nackte Kästchen. In Formularen nehmt ihr CheckboxField, das bringt die Beschriftung mit.' } } },
  args: { 'aria-label': 'Zustimmen', disabled: false },
  argTypes: { disabled: { control: 'boolean' }, asChild: { table: { disable: true } } },
})

export const Playground = meta.story({ args: { defaultChecked: true } })

export const Unchecked = meta.story()

export const Disabled = meta.story({ args: { disabled: true } })
