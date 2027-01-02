import preview from '../../.storybook/preview'
import { PersonAvatar } from '@/components/PersonAvatar'

const meta = preview.meta({
  title: 'Molecules/PersonAvatar',
  component: PersonAvatar,
  args: { name: 'Mia Gruber', size: 'lg' },
  argTypes: {
    size: { control: 'select', options: ['sm', 'default', 'lg'] },
    asChild: { table: { disable: true } },
  },
})

export const Playground = meta.story()

// Ein gezeichnetes Porträt als Daten-URL, so braucht die Story keinen Server
const PORTRAIT = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><rect width="44" height="44" fill="teal"/><circle cx="22" cy="17" r="8" fill="white"/><circle cx="22" cy="44" r="16" fill="white"/></svg>',
)}`

export const WithImage = meta.story({ args: { imageUrl: PORTRAIT } })

export const Small = meta.story({ args: { size: 'sm' } })
