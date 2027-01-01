import preview from '../../.storybook/preview'
import { ValueSummary } from '@/components/ValueSummary'

const meta = preview.meta({
  title: 'Molecules/ValueSummary',
  component: ValueSummary,
  args: {
    rows: [{ label: 'Einnahmen', value: '12.500,00 €' }, { label: 'Ausgaben', value: '3.200,00 €' }],
    total: { label: 'Vorläufiger Gewinn', value: '9.300,00 €' },
  },
})

export const Playground = meta.story()

export const WithHint = meta.story({ args: { hint: 'Beispieldaten, kein endgültiger Steuerbetrag.' } })
