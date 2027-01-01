import preview from '../../.storybook/preview'
import { AlertCard } from '@/components/AlertCard'

const meta = preview.meta({
  title: 'Molecules/AlertCard',
  component: AlertCard,
  args: {
    variant: 'error',
    title: '2 Angaben fehlen oder sind ungültig',
    children: 'Das PDF kann erst erstellt werden, wenn sie korrigiert sind.',
  },
  argTypes: {
    variant: { control: 'select', options: ['error', 'success', 'info'] },
    children: { control: 'text' },
  },
})

export const Playground = meta.story()

export const Success = meta.story({
  args: {
    variant: 'success',
    title: 'Alle relevanten Pflichtangaben sind vollständig und geprüft',
    children: 'Bitte bestätigen Sie die Richtigkeit, bevor Sie das PDF erstellen.',
  },
})

export const Info = meta.story({
  args: { variant: 'info', title: 'Passt die Frage nicht?', children: 'Überspringen Sie sie und ergänzen Sie die Antwort später.' },
})

export const TitleOnly = meta.story({ args: { children: undefined } })
