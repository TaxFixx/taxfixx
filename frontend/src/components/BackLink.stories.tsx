import preview from '../../.storybook/preview'
import { MemoryRouter } from 'react-router-dom'
import { BackLink } from '@/components/BackLink'

const meta = preview.meta({
  title: 'Molecules/BackLink',
  component: BackLink,
  args: { to: '/', label: 'Meine Erklärungen' },
  decorators: [(Story) => <MemoryRouter><Story /></MemoryRouter>],
})

export const Playground = meta.story()
