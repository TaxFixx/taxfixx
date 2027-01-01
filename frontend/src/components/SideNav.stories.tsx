import preview from '../../.storybook/preview'
import { FileTextIcon, HouseIcon, ListChecksIcon, ShieldCheckIcon } from 'lucide-react'
import { MemoryRouter } from 'react-router-dom'
import { fn } from 'storybook/test'
import { BackLink } from '@/components/BackLink'
import { HelpCard } from '@/components/HelpCard'
import { LanguageSwitch } from '@/components/LanguageSwitch'
import { SideNav } from '@/components/SideNav'
import { Button } from '@/components/ui/button'

const meta = preview.meta({
  title: 'Organisms/SideNav',
  component: SideNav,
  args: {
    links: [
      { to: '/overview', label: 'Übersicht', icon: HouseIcon },
      { to: '/questions', label: 'Fragebogen', icon: ListChecksIcon },
      { to: '/review', label: 'Prüfen und bestätigen', icon: ShieldCheckIcon },
      { to: '/pdf', label: 'PDF (noch nicht verfügbar)', icon: FileTextIcon, isDisabled: true },
    ],
    isCollapsed: false,
  },
  argTypes: { links: { control: false }, header: { control: false }, footer: { control: false } },
  parameters: { layout: 'fullscreen', frame: { width: 800, height: 560 } },
  globals: { viewport: { value: 'desktop' } },
  decorators: [(Story) => <MemoryRouter initialEntries={['/questions']}><div className="flex"><Story /></div></MemoryRouter>],
})

export const Playground = meta.story()

export const Collapsed = meta.story({ args: { isCollapsed: true } })

export const WithHeaderAndFooter = meta.story({
  args: {
    header: <><BackLink to="/" label="Meine Erklärungen" /><HelpCard title="Steuerjahr 2026">E 1 mit Beilage E 1a</HelpCard></>,
    footer: (
      <>
        <LanguageSwitch
          languages={[{ value: 'de', label: 'DE', name: 'Deutsch' }, { value: 'en', label: 'EN', name: 'Englisch' }]}
          value="de"
          onValueChange={fn()}
        />
        <Button variant="ghost">Abmelden</Button>
      </>
    ),
  },
  parameters: { frame: { width: 800, height: 760 } },
})
