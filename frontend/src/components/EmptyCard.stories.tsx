import preview from '../../.storybook/preview'
import { Button } from '@/components/ui/button'
import { EmptyCard } from '@/components/EmptyCard'

const meta = preview.meta({
  title: 'Molecules/EmptyCard',
  component: EmptyCard,
  args: {
    title: 'Noch keine Erklärung',
    description: 'Legen Sie Ihre erste Erklärung an. Das Steuerjahr 2025 ist voreingestellt.',
    action: <Button>Neue Erklärung</Button>,
  },
  argTypes: { action: { control: false } },
})

export const Playground = meta.story()

export const WithoutAction = meta.story({
  args: { title: 'Keine Treffer', description: 'Versuchen Sie es mit einem anderen Suchwort.', action: undefined },
})
