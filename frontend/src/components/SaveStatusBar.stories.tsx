import preview from '../../.storybook/preview'
import { SaveStatusBar } from '@/components/SaveStatusBar'

const meta = preview.meta({
  title: 'Molecules/SaveStatusBar',
  component: SaveStatusBar,
  args: { status: 'saved', label: 'Automatisch gespeichert um 14:32' },
  argTypes: { status: { control: 'select', options: ['saving', 'saved', 'failed'] } },
})

export const Playground = meta.story()

export const Saving = meta.story({ args: { status: 'saving', label: 'Wird gespeichert …' } })

export const Failed = meta.story({
  args: { status: 'failed', label: 'Speichern fehlgeschlagen. Ihre Änderung wurde nicht gespeichert.' },
})
