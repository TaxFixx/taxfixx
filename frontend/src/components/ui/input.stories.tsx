import preview from '../../../.storybook/preview'
import { Input } from '@/components/ui/input'

const meta = preview.meta({
  title: 'Atoms/Input',
  component: Input,
  parameters: { docs: { description: { component: 'Das nackte Eingabefeld. In Formularen nehmt ihr FormField, das bringt Label und Fehlermeldung mit.' } } },
  args: { 'aria-label': 'Ort', placeholder: 'z. B. Graz', disabled: false },
  argTypes: { placeholder: { control: 'text' }, disabled: { control: 'boolean' } },
})

export const Playground = meta.story()

export const Filled = meta.story({ args: { defaultValue: 'Graz' } })

export const Invalid = meta.story({ args: { defaultValue: '??', 'aria-invalid': true } })

export const Disabled = meta.story({ args: { defaultValue: 'Graz', disabled: true } })
