import preview from '../../.storybook/preview'
import { useTokenValue } from './useTokenValue'

// Zeigt alle Farb-Tokens aus src/index.css. Vergleiche Name und Hex mit Figma, Seite "01 Design System".
const TOKENS = [
  'background-page', 'surface-default', 'surface-subtle', 'surface-hover',
  'text-primary', 'text-secondary', 'text-on-action',
  'brand-navy', 'action-primary', 'action-primary-hover',
  'status-success', 'status-success-bg', 'status-error', 'status-error-bg',
  'border-subtle', 'border-input', 'focus-ring',
  'nav-selected-bg', 'nav-selected-text',
  'disabled-bg', 'disabled-text', 'scrim-backdrop',
]

function Swatch({ name }: { name: string }) {
  const hex = useTokenValue(`--color-${name}`).toUpperCase()
  return (
    <div className="w-52">
      <div
        className="h-14 rounded-sm border border-border-subtle"
        style={{ backgroundColor: `var(--color-${name})` }}
      />
      <p className="mt-2 text-base font-medium">{name}</p>
      <p className="text-base text-text-secondary">{hex}</p>
    </div>
  )
}

const meta = preview.meta({
  title: 'Design System/Colors',
  // Diese Seite zeigt nur Werte, es gibt keinen Aufruf zum Kopieren
  parameters: { docs: { canvas: { sourceState: 'none' } } },
  render: () => (
    <div className="flex flex-wrap gap-6 p-6">
      {TOKENS.map((t) => (
        <Swatch key={t} name={t} />
      ))}
    </div>
  ),
})

export const Alle = meta.story()
