import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { ChoiceField } from '@/components/ChoiceField'

const meta = preview.meta({
  title: 'Molecules/ChoiceField',
  component: ChoiceField,
  args: {
    label: 'Hatten Sie Ausgaben für Ausstattung?',
    options: [{ value: 'yes', label: 'Ja' }, { value: 'no', label: 'Nein' }],
    defaultValue: 'yes',
    error: '',
    disabled: false,
  },
  argTypes: { disabled: { control: 'boolean' }, asChild: { table: { disable: true } } },
})

export const Playground = meta.story()

export const Empty = meta.story({
  args: { defaultValue: undefined, onValueChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('radio', { name: 'Nein' }))
    await expect(args.onValueChange).toHaveBeenCalledWith('no')
  },
})

export const WithDescription = meta.story({
  args: {
    label: 'Variante der Beilage',
    options: [
      { value: 'e1a', label: 'E 1a', description: 'Einnahmen-Ausgaben-Rechnung' },
      { value: 'e1a-k', label: 'E 1a-K', description: 'Pauschalierung für Kleinunternehmer/innen' },
    ],
    defaultValue: 'e1a',
  },
})

export const Invalid = meta.story({ args: { defaultValue: undefined, error: 'Bitte wählen Sie eine Antwort.' } })

export const Disabled = meta.story({ args: { disabled: true } })
