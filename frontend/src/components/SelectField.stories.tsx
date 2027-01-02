import preview from '../../.storybook/preview'
import { expect, fn, screen } from 'storybook/test'
import { SelectField } from '@/components/SelectField'

const meta = preview.meta({
  title: 'Molecules/SelectField',
  component: SelectField,
  args: {
    id: 'attachment',
    label: 'Aktive Beilage',
    hint: 'Genau eine Beilage ist aktiv: E 1a oder E 1a-K.',
    error: '',
    placeholder: 'Bitte wählen',
    options: [{ value: 'e1a', label: 'E 1a' }, { value: 'e1a-k', label: 'E 1a-K' }],
    defaultValue: 'e1a',
    disabled: false,
  },
  argTypes: { disabled: { control: 'boolean' } },
})

export const Playground = meta.story()

export const Empty = meta.story({
  args: { id: 'attachment-empty', defaultValue: undefined, onValueChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Aktive Beilage' }))
    await userEvent.click(await screen.findByRole('option', { name: 'E 1a-K' }))
    await expect(args.onValueChange).toHaveBeenCalledWith('e1a-k')
  },
})

export const Invalid = meta.story({
  args: { id: 'attachment-invalid', defaultValue: undefined, error: 'Bitte wählen Sie eine Beilage.' },
})

export const Disabled = meta.story({ args: { id: 'attachment-disabled', disabled: true } })
