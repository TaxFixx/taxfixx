import preview from '../../.storybook/preview'
import { LoadingCard } from '@/components/LoadingCard'

const meta = preview.meta({
  title: 'Molecules/LoadingCard',
  component: LoadingCard,
  args: { label: 'Inhalt wird geladen', lines: 3 },
  argTypes: { lines: { control: { type: 'number', min: 1, max: 12 } } },
})

export const Playground = meta.story()

export const ManyLines = meta.story({ args: { lines: 8 } })
