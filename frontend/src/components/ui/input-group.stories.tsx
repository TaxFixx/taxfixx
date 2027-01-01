import preview from '../../../.storybook/preview'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'

const meta = preview.meta({
  title: 'Atoms/InputGroup',
  component: InputGroup,
  parameters: { docs: { description: { component: 'Ein Eingabefeld mit Zusatz davor oder dahinter, zum Beispiel einer Einheit.' } } },
})

export const Playground = meta.story({
  render: (args) => (
    <InputGroup {...args}>
      <InputGroupInput aria-label="Betrag" placeholder="0,00" />
      <InputGroupAddon align="inline-end">EUR</InputGroupAddon>
    </InputGroup>
  ),
})
