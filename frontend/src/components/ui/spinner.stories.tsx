import preview from '../../../.storybook/preview'
import { Spinner } from '@/components/ui/spinner'

const meta = preview.meta({
  title: 'Atoms/Spinner',
  component: Spinner,
  parameters: { docs: { description: { component: 'Ein drehendes Zeichen für kurzes Warten, zum Beispiel in einem Button. Lädt ein ganzer Abschnitt, nehmt ihr LoadingCard.' } } },
})

export const Playground = meta.story()

export const Large = meta.story({ args: { className: 'size-8 text-primary' } })
