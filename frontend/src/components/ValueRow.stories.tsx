import preview from '../../.storybook/preview'
import { Button } from '@/components/ui/button'
import { ValueRow } from '@/components/ValueRow'

const meta = preview.meta({
  title: 'Molecules/ValueRow',
  component: ValueRow,
  args: { label: 'Betriebseinnahmen', value: '12.500,00 €', tone: 'default', isTotal: false },
  argTypes: {
    tone: { control: 'select', options: ['default', 'muted', 'error'] },
    isTotal: { control: 'boolean' },
    action: { control: false },
  },
})

export const Playground = meta.story()

export const WithAction = meta.story({ args: { action: <Button variant="ghost">Ändern</Button> } })

export const Missing = meta.story({
  args: {
    label: 'Sonstige Betriebsausgaben',
    value: 'Angabe fehlt',
    tone: 'error',
    action: <Button variant="ghost">Ändern</Button>,
  },
})

export const Open = meta.story({ args: { label: 'Ausgaben für Ausstattung', value: 'noch offen', tone: 'muted' } })

export const Total = meta.story({ args: { label: 'Vorläufiger Gewinn', value: '9.300,00 €', isTotal: true } })
