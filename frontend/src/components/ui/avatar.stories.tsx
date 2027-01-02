import preview from '../../../.storybook/preview'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

const meta = preview.meta({
  title: 'Atoms/Avatar',
  component: Avatar,
  parameters: { docs: { description: { component: 'Ein runder Rahmen für ein Bild oder Initialen. Für Personen nehmt ihr PersonAvatar.' } } },
  args: { size: 'lg' },
  argTypes: { size: { control: 'select', options: ['sm', 'default', 'lg'] }, asChild: { table: { disable: true } } },
  render: (args) => <Avatar {...args}><AvatarFallback>MG</AvatarFallback></Avatar>,
})

export const Playground = meta.story()

export const Small = meta.story({ args: { size: 'sm' } })
