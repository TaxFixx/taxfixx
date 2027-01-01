import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { AppLogo } from '@/components/AppLogo'
import { PersonAvatar } from '@/components/PersonAvatar'
import { TopNav } from '@/components/TopNav'

const meta = preview.meta({
  title: 'Organisms/TopNav',
  component: TopNav,
  args: { title: 'Fragebogen', subtitle: 'Steuerjahr 2026 · E 1 mit Beilage E 1a', logo: <AppLogo /> },
  argTypes: { logo: { control: false }, actions: { control: false }, isNavOpen: { control: 'boolean' } },
  parameters: { layout: 'fullscreen', frame: { width: 1000, height: 160 } },
  globals: { viewport: { value: 'desktop' } },
})

export const Playground = meta.story()

export const WithNavToggle = meta.story({
  args: { isNavOpen: true, onToggleNav: fn(), actions: <PersonAvatar name="Mia Gruber" /> },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Navigation einklappen' }))
    await expect(args.onToggleNav).toHaveBeenCalledOnce()
  },
})

export const Phone = meta.story({
  args: { actions: <PersonAvatar name="Mia Gruber" /> },
  parameters: { frame: { width: 390, height: 200 } },
  globals: { viewport: { value: 'phone' } },
})
