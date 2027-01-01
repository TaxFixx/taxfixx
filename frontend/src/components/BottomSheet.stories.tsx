import preview from '../../.storybook/preview'
import { expect, screen } from 'storybook/test'
import { BottomSheet } from '@/components/BottomSheet'
import { HelpCard } from '@/components/HelpCard'
import { Button } from '@/components/ui/button'

const meta = preview.meta({
  title: 'Organisms/BottomSheet',
  component: BottomSheet,
  args: {
    defaultOpen: true,
    title: 'Was zählt dazu?',
    description: 'Kurz erklärt',
    children: 'Anschaffungen für Ihre Arbeit, zum Beispiel Werkzeug oder Büromöbel.',
  },
  argTypes: {
    children: { control: 'text' },
    trigger: { control: false },
    open: { control: false },
    defaultOpen: { control: false },
  },
  parameters: { frame: { width: 390, height: 560 } },
  globals: { viewport: { value: 'phone' } },
})

export const Playground = meta.story()

export const LongContent = meta.story({
  args: {
    children: (
      <div className="flex flex-col gap-4">
        <HelpCard title="Werkzeug">Alles, was Sie für Ihre Arbeit in die Hand nehmen.</HelpCard>
        <HelpCard title="Büromöbel">Schreibtisch, Sessel, Regale und Lampen.</HelpCard>
        <HelpCard title="Geräte">Computer, Drucker und Telefon.</HelpCard>
        <HelpCard title="Software">Programme, die Sie für Ihren Betrieb brauchen.</HelpCard>
        <HelpCard title="Fachbücher">Bücher und Zeitschriften zu Ihrem Beruf.</HelpCard>
      </div>
    ),
  },
})

export const WithTrigger = meta.story({
  args: { defaultOpen: false, trigger: <Button variant="outline">Mehr dazu</Button> },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Mehr dazu' }))
    await expect(await screen.findByRole('dialog', { name: 'Was zählt dazu?' })).toBeInTheDocument()
  },
})
