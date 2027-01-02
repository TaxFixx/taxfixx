import preview from '../../.storybook/preview'
import { HelpCard } from '@/components/HelpCard'

const meta = preview.meta({
  title: 'Molecules/HelpCard',
  component: HelpCard,
  args: {
    title: 'So finden Sie den Betrag',
    children: 'Zählen Sie alle Einnahmen Ihres Betriebs im Steuerjahr zusammen, zum Beispiel Honorare und Verkäufe. Die Beträge finden Sie in Ihren Rechnungen.',
  },
  argTypes: { children: { control: 'text' } },
})

export const Playground = meta.story()
