import preview from '../../.storybook/preview'
import { StatusBadge } from '@/components/StatusBadge'

const meta = preview.meta({
  title: 'Molecules/StatusBadge',
  component: StatusBadge,
  args: { tone: 'progress', label: 'In Bearbeitung' },
  argTypes: { tone: { control: 'select', options: ['progress', 'success', 'error'] } },
})

export const Playground = meta.story()

export const Success = meta.story({ args: { tone: 'success', label: 'PDF vorhanden' } })

export const Error = meta.story({ args: { tone: 'error', label: 'Angabe fehlt' } })
