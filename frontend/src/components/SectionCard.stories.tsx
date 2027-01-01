import preview from '../../.storybook/preview'
import { Button } from '@/components/ui/button'
import { SectionCard } from '@/components/SectionCard'

const meta = preview.meta({
  title: 'Molecules/SectionCard',
  component: SectionCard,
  args: { title: 'Einnahmen', variant: 'default', children: 'Hier steht der Inhalt des Abschnitts.' },
  argTypes: {
    variant: { control: 'select', options: ['default', 'muted'] },
    children: { control: 'text' },
    action: { control: false },
  },
})

export const Playground = meta.story()

export const WithAction = meta.story({ args: { action: <Button variant="ghost">Ändern</Button> } })

export const Muted = meta.story({
  args: {
    title: 'Formularvorschau',
    variant: 'muted',
    action: <Button variant="outline">Vorschau öffnen</Button>,
    children: 'So sieht das ausgefüllte Formular aus.',
  },
})
