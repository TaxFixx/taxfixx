import preview from '../../.storybook/preview'
import { StepBar } from '@/components/StepBar'

const meta = preview.meta({
  title: 'Molecules/StepBar',
  component: StepBar,
  args: { steps: ['Fragebogen', 'Prüfen und bestätigen', 'PDF'], current: 2, orientation: 'horizontal' },
  argTypes: {
    current: { control: { type: 'number', min: 1, max: 3 } },
    orientation: { control: 'select', options: ['horizontal', 'vertical'] },
  },
})

export const Playground = meta.story()

export const First = meta.story({ args: { current: 1 } })

export const Last = meta.story({ args: { current: 3 } })

export const Vertical = meta.story({
  args: {
    steps: ['Beilage und Jahr', 'Betriebseinnahmen', 'Betriebsausgaben', 'Weitere Angaben', 'Prüfen und bestätigen', 'PDF erstellen'],
    current: 3,
    orientation: 'vertical',
  },
})
