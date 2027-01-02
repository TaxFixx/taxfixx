import preview from '../../.storybook/preview'
import { AppLogo } from '@/components/AppLogo'

const meta = preview.meta({
  title: 'Atoms/AppLogo',
  component: AppLogo,
})

export const Playground = meta.story({ args: { alt: 'Taxfix' } })
