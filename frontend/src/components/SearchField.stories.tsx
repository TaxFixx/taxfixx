import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { SearchField } from '@/components/SearchField'

const meta = preview.meta({
  title: 'Molecules/SearchField',
  component: SearchField,
  args: { label: 'Fragen durchsuchen', disabled: false },
  argTypes: { disabled: { control: 'boolean' } },
})

export const Playground = meta.story()

export const Filled = meta.story({
  args: { value: 'Ausstattung', onChange: fn(), onClear: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Suche leeren' }))
    await expect(args.onClear).toHaveBeenCalledOnce()
  },
})

export const Disabled = meta.story({ args: { disabled: true } })
