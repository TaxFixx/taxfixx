import preview from '../../../.storybook/preview'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'

const meta = preview.meta({
  title: 'Atoms/Field',
  component: Field,
  parameters: { docs: { description: { component: 'Ordnet Label, Feld, Hinweis und Fehlermeldung untereinander an. FormField, SelectField und CheckboxField bauen darauf auf.' } } },
})

export const Playground = meta.story({
  render: (args) => (
    <Field {...args}>
      <FieldLabel htmlFor="city">Ort</FieldLabel>
      <Input id="city" aria-describedby="city-hint" />
      <FieldDescription id="city-hint">Ohne Postleitzahl</FieldDescription>
    </Field>
  ),
})

export const Invalid = meta.story({
  render: (args) => (
    <Field {...args}>
      <FieldLabel htmlFor="city-invalid">Ort</FieldLabel>
      <Input id="city-invalid" aria-invalid aria-describedby="city-error" />
      <FieldError id="city-error">Bitte geben Sie einen Ort ein.</FieldError>
    </Field>
  ),
})
