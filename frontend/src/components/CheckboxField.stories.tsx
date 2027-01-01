import preview from '../../.storybook/preview'
import { expect } from 'storybook/test'
import { CheckboxField } from '@/components/CheckboxField'

const meta = preview.meta({
  title: 'Molecules/CheckboxField',
  component: CheckboxField,
  args: { id: 'confirm', label: 'Ich bestätige die Richtigkeit meiner Angaben', hint: '', error: '', disabled: false },
  argTypes: { disabled: { control: 'boolean' }, asChild: { table: { disable: true } } },
})

export const Playground = meta.story()

export const Checked = meta.story({ args: { id: 'confirm-checked', defaultChecked: true } })

export const Disabled = meta.story({
  args: { id: 'confirm-disabled', disabled: true, hint: 'Erst möglich, wenn alle Angaben vollständig sind.' },
})

export const Invalid = meta.story({
  args: { id: 'confirm-invalid', error: 'Bitte bestätigen Sie Ihre Angaben.' },
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox')
    await userEvent.click(canvas.getByText('Ich bestätige die Richtigkeit meiner Angaben'))
    await expect(checkbox).toBeChecked()
    await userEvent.click(checkbox)
    await expect(checkbox).not.toBeChecked()
  },
})
