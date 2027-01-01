import preview from '../../../.storybook/preview'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

const meta = preview.meta({
  title: 'Atoms/RadioGroup',
  component: RadioGroup,
  parameters: { docs: { description: { component: 'Eine Gruppe, in der genau eine Antwort gilt. Für Antworten als Karten nehmt ihr ChoiceField.' } } },
  args: { 'aria-label': 'Antwort', defaultValue: 'yes', disabled: false },
  argTypes: { disabled: { control: 'boolean' }, asChild: { table: { disable: true } } },
  render: (args) => (
    <RadioGroup {...args}>
      <Label><RadioGroupItem value="yes" />Ja</Label>
      <Label><RadioGroupItem value="no" />Nein</Label>
    </RadioGroup>
  ),
})

export const Playground = meta.story()

export const Disabled = meta.story({ args: { disabled: true } })
