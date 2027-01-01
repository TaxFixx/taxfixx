import preview from '../../.storybook/preview'
import { ProgressBar } from '@/components/ProgressBar'

const meta = preview.meta({
  title: 'Molecules/ProgressBar',
  component: ProgressBar,
  args: { label: 'Schritt 3 von 6', value: 50, valueLabel: '50 % erledigt' },
  argTypes: { value: { control: { type: 'range', min: 0, max: 100 } } },
})

export const Playground = meta.story()

export const Empty = meta.story({ args: { label: '0 von 3 Fragen beantwortet', value: 0, valueLabel: '' } })

export const Full = meta.story({ args: { label: 'Schritt 6 von 6', value: 100, valueLabel: '100 % erledigt' } })
