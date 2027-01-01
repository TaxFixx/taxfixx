import preview from '../../.storybook/preview'
import { expect } from 'storybook/test'
import { FormField } from '@/components/FormField'

const meta = preview.meta({
  title: 'Molecules/FormField',
  component: FormField,
  args: {
    id: 'income',
    label: 'Betriebseinnahmen',
    hint: 'Deutsches Zahlenformat, zum Beispiel 12.500,00',
    error: '',
    suffix: 'EUR',
    placeholder: '0,00',
    disabled: false,
  },
  argTypes: { placeholder: { control: 'text' }, disabled: { control: 'boolean' } },
})

export const Playground = meta.story()

export const Filled = meta.story({ args: { id: 'income-filled', defaultValue: '12.500,00' } })

export const Invalid = meta.story({
  args: {
    id: 'income-invalid',
    defaultValue: '12.500,005',
    error: 'Bitte höchstens zwei Nachkommastellen eingeben, zum Beispiel 12.500,00.',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Betriebseinnahmen')).toHaveAccessibleDescription(/zwei Nachkommastellen/)
  },
})

export const Disabled = meta.story({ args: { id: 'income-disabled', defaultValue: '12.500,00', disabled: true } })

export const WithoutSuffix = meta.story({
  args: { id: 'name', label: 'Name', hint: '', suffix: '', placeholder: 'z. B. Mia Gruber' },
})
