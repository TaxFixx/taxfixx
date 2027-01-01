import preview from '../../../.storybook/preview'
import { Skeleton } from '@/components/ui/skeleton'

const meta = preview.meta({
  title: 'Atoms/Skeleton',
  component: Skeleton,
  parameters: { docs: { description: { component: 'Ein grauer Platzhalter, solange ein Inhalt lädt.' } } },
})

export const Playground = meta.story({ args: { className: 'h-2.5 w-60' } })
