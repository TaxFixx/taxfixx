import preview from '../../../.storybook/preview'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const meta = preview.meta({
  title: 'Atoms/Card',
  component: Card,
  parameters: { docs: { description: { component: 'Ein gerahmter Block für beliebigen Inhalt. Für einen Abschnitt mit Titel nehmt ihr SectionCard.' } } },
})

export const Playground = meta.story({
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Unterlagen</CardTitle>
        <CardDescription>Das hilft Ihnen beim Ausfüllen</CardDescription>
        <CardAction><Button variant="outline">Ansehen</Button></CardAction>
      </CardHeader>
      <CardContent>Rechnungen und Belege des Jahres</CardContent>
    </Card>
  ),
})
