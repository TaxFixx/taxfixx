import preview from '../../../.storybook/preview'
import { CircleAlertIcon, CircleCheckIcon, InfoIcon } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

const meta = preview.meta({
  title: 'Atoms/Alert',
  component: Alert,
  parameters: { docs: { description: { component: 'Der nackte Kasten einer Meldung. Für Fehler, Erfolg und Hinweis nehmt ihr AlertCard.' } } },
  args: {
    variant: 'destructive',
    children: (
      <>
        <CircleAlertIcon />
        <AlertTitle>Die Eingabe ist ungültig</AlertTitle>
        <AlertDescription>Bitte korrigieren Sie das Feld.</AlertDescription>
      </>
    ),
  },
  argTypes: { children: { control: false }, variant: { control: 'select', options: ['default', 'destructive', 'success'] } },
})

export const Playground = meta.story()

export const Success = meta.story({
  args: {
    variant: 'success',
    children: <><CircleCheckIcon /><AlertTitle>Alles gespeichert</AlertTitle></>,
  },
})

export const Default = meta.story({
  args: {
    variant: 'default',
    children: <><InfoIcon /><AlertTitle>Die Sprache lässt sich jederzeit ändern</AlertTitle></>,
  },
})
