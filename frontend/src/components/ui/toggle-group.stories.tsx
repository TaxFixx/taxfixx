import preview from '../../../.storybook/preview'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const meta = preview.meta({
  title: 'Atoms/ToggleGroup',
  component: ToggleGroup,
  parameters: { docs: { description: { component: 'Mehrere Knöpfe, von denen einer oder mehrere gewählt sind. Für die Sprache nehmt ihr LanguageSwitch.' } } },
  args: { type: 'single', spacing: 1, defaultValue: 'list', 'aria-label': 'Ansicht' },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="list">Liste</ToggleGroupItem>
      <ToggleGroupItem value="cards">Karten</ToggleGroupItem>
    </ToggleGroup>
  ),
})

export const Playground = meta.story()
