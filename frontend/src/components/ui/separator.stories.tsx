import preview from '../../../.storybook/preview'
import { Separator } from '@/components/ui/separator'

const meta = preview.meta({
  title: 'Atoms/Separator',
  component: Separator,
  parameters: { docs: { description: { component: 'Eine feine Linie zwischen zwei Abschnitten.' } } },
  argTypes: { orientation: { control: 'select', options: ['horizontal', 'vertical'] }, asChild: { table: { disable: true } } },
  render: (args) => <div className="h-12"><Separator {...args} /></div>,
})

export const Playground = meta.story({ args: { orientation: 'horizontal' } })

export const Vertical = meta.story({ args: { orientation: 'vertical' } })
