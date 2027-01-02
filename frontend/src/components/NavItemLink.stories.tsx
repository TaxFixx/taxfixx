import preview from '../../.storybook/preview'
import { ListChecksIcon } from 'lucide-react'
import { MemoryRouter } from 'react-router-dom'
import { NavItemLink } from '@/components/NavItemLink'

const meta = preview.meta({
  title: 'Molecules/NavItemLink',
  component: NavItemLink,
  args: { item: { to: '/questions', label: 'Fragebogen', icon: ListChecksIcon }, isCollapsed: false },
  argTypes: { item: { control: false }, isCollapsed: { control: 'boolean' } },
  parameters: { path: '/questions' },
  decorators: [
    (Story, { parameters }) => (
      <MemoryRouter initialEntries={[parameters.path]}><div className="w-62"><Story /></div></MemoryRouter>
    ),
  ],
})

export const Playground = meta.story()

export const Inactive = meta.story({ parameters: { path: '/' } })

export const Disabled = meta.story({
  args: { item: { to: '/pdf', label: 'PDF (noch nicht verfügbar)', icon: ListChecksIcon, isDisabled: true } },
})

export const Collapsed = meta.story({ args: { isCollapsed: true } })
