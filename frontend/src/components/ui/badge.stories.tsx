import preview from '../../../.storybook/preview'
import { Badge } from '@/components/ui/badge'

const meta = preview.meta({
  title: 'Atoms/Badge',
  component: Badge,
  parameters: { docs: { description: { component: 'Eine kleine Marke. Für den Status eines Eintrags nehmt ihr StatusBadge, das bringt das Icon mit.' } } },
  args: { children: 'In Bearbeitung', variant: 'secondary' },
  argTypes: {
    variant: { control: 'select', options: ['secondary', 'success', 'error', 'default', 'outline'] },
    children: { control: 'text' },
    asChild: { table: { disable: true } },
  },
})

export const Playground = meta.story()

export const Success = meta.story({ args: { variant: 'success', children: 'Fertig' } })

export const Error = meta.story({ args: { variant: 'error', children: 'Fehlt' } })

export const Default = meta.story({ args: { variant: 'default', children: 'Neu' } })

export const Outline = meta.story({ args: { variant: 'outline', children: 'Entwurf' } })
