import preview from '../../../.storybook/preview'
import { PlusIcon, TrashIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'

const meta = preview.meta({
  title: 'Atoms/Button',
  component: Button,
  parameters: { docs: { description: { component: 'Löst eine Aktion aus. Je Abschnitt gibt es nur eine Hauptaktion (default), alles andere ist outline oder ghost.' } } },
  args: { children: 'Weiter', variant: 'default', size: 'default', disabled: false },
  argTypes: {
    variant: { control: 'select', options: ['default', 'outline', 'ghost', 'destructive', 'ghost-destructive', 'link'] },
    size: { control: 'select', options: ['default', 'sm', 'lg'] },
    children: { control: 'text' },
    disabled: { control: 'boolean' },
    asChild: { table: { disable: true } },
  },
})

export const Playground = meta.story()

export const Outline = meta.story({ args: { variant: 'outline', children: 'Zurück' } })

export const Ghost = meta.story({ args: { variant: 'ghost', children: 'Ändern' } })

export const Destructive = meta.story({ args: { variant: 'destructive', children: 'Löschen' } })

export const GhostDestructive = meta.story({ args: { variant: 'ghost-destructive', children: 'Löschen' } })

export const Disabled = meta.story({ args: { disabled: true } })

export const WithIcon = meta.story({
  args: { children: <><PlusIcon />Neuer Eintrag</> },
})

export const Loading = meta.story({
  args: { disabled: true, children: <><Spinner />Wird erstellt</> },
})

export const IconOnly = meta.story({
  args: { size: 'icon', variant: 'ghost-destructive', 'aria-label': 'Löschen', children: <TrashIcon /> },
})
