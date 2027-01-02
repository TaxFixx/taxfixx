import preview from '../../../.storybook/preview'
import { Progress } from '@/components/ui/progress'

const meta = preview.meta({
  title: 'Atoms/Progress',
  component: Progress,
  parameters: { docs: { description: { component: 'Der nackte Balken. Mit Beschriftung nehmt ihr ProgressBar.' } } },
  args: { 'aria-label': 'Fortschritt', value: 50 },
  argTypes: { value: { control: { type: 'range', min: 0, max: 100 } }, asChild: { table: { disable: true } } },
})

export const Playground = meta.story()

export const Empty = meta.story({ args: { value: 0 } })

export const Full = meta.story({ args: { value: 100 } })
