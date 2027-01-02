import preview from '../../.storybook/preview'
import { FileTextIcon, HouseIcon, ListChecksIcon, ShieldCheckIcon } from 'lucide-react'
import { MemoryRouter } from 'react-router-dom'
import { BottomNav } from '@/components/BottomNav'

const meta = preview.meta({
  title: 'Organisms/BottomNav',
  component: BottomNav,
  args: {
    links: [
      { to: '/overview', label: 'Start', icon: HouseIcon },
      { to: '/questions', label: 'Fragen', icon: ListChecksIcon },
      { to: '/review', label: 'Prüfen', icon: ShieldCheckIcon },
      { to: '/pdf', label: 'PDF', icon: FileTextIcon },
    ],
  },
  argTypes: { links: { control: false } },
  parameters: { layout: 'fullscreen', frame: { width: 390, height: 200 } },
  globals: { viewport: { value: 'phone' } },
  decorators: [(Story) => <MemoryRouter initialEntries={['/questions']}><Story /></MemoryRouter>],
})

export const Playground = meta.story()

export const WithDisabledItem = meta.story({
  args: {
    links: [
      { to: '/overview', label: 'Start', icon: HouseIcon },
      { to: '/questions', label: 'Fragen', icon: ListChecksIcon },
      { to: '/pdf', label: 'PDF', icon: FileTextIcon, isDisabled: true },
    ],
  },
})
