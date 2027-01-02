import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { LanguageSwitch } from '@/components/LanguageSwitch'

const meta = preview.meta({
  title: 'Molecules/LanguageSwitch',
  component: LanguageSwitch,
  args: {
    languages: [{ value: 'de', label: 'DE', name: 'Deutsch' }, { value: 'en', label: 'EN', name: 'Englisch' }],
    value: 'de',
    onValueChange: fn(),
  },
  argTypes: { value: { control: 'select', options: ['de', 'en'] } },
})

export const Playground = meta.story()

export const SecondSelected = meta.story({
  args: { value: 'en' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('radio', { name: 'Englisch' }))
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await userEvent.click(canvas.getByRole('radio', { name: 'Deutsch' }))
    await expect(args.onValueChange).toHaveBeenCalledWith('de')
  },
})
