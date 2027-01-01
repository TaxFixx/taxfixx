import preview from '../../../.storybook/preview'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const meta = preview.meta({
  title: 'Atoms/Select',
  component: Select,
  parameters: { docs: { description: { component: 'Die nackte Auswahl. In Formularen nehmt ihr SelectField, das bringt Label und Fehlermeldung mit.' } } },
  args: { defaultValue: '2026', disabled: false },
  argTypes: { disabled: { control: 'boolean' } },
  render: (args) => (
    <Select {...args}>
      <SelectTrigger aria-label="Jahr"><SelectValue /></SelectTrigger>
      <SelectContent position="popper">
        <SelectItem value="2026">2026</SelectItem>
        <SelectItem value="2025">2025</SelectItem>
      </SelectContent>
    </Select>
  ),
})

export const Playground = meta.story()

export const Disabled = meta.story({ args: { disabled: true } })
