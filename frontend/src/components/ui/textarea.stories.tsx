import preview from '../../../.storybook/preview'
import { Textarea } from '@/components/ui/textarea'

const meta = preview.meta({
  title: 'Atoms/Textarea',
  component: Textarea,
  parameters: { docs: { description: { component: 'Ein Eingabefeld für mehrere Zeilen Text.' } } },
  args: { 'aria-label': 'Anmerkung', placeholder: 'Ihre Anmerkung', disabled: false },
  argTypes: { placeholder: { control: 'text' }, disabled: { control: 'boolean' } },
})

export const Playground = meta.story()

export const Invalid = meta.story({ args: { defaultValue: 'Zu kurz', 'aria-invalid': true } })

export const Disabled = meta.story({ args: { disabled: true } })
