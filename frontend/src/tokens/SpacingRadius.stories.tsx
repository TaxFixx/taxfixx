import preview from '../../.storybook/preview'
import { useTokenValue } from './useTokenValue'

// Zeigt Abstände und Radien aus src/index.css. Die Stufen kommen aus Figma, Seite "01 Design System".
const STEPS = [1, 2, 3, 4, 6, 8, 12]
const RADII = ['radius-sm', 'radius-md', 'radius-lg']

function SpaceBox({ step }: { step: number }) {
  const unit = useTokenValue('--spacing')
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="bg-action-primary" style={{ width: `calc(var(--spacing) * ${step})`, height: `calc(var(--spacing) * ${step})` }} />
      <p className="text-base font-medium">gap-{step}</p>
      <p className="text-base text-text-secondary">{parseFloat(unit) * 16 * step} px</p>
    </div>
  )
}

function RadiusBox({ name }: { name: string }) {
  const value = useTokenValue(`--${name}`)
  return (
    <div>
      <div className="h-16 w-24 border border-border-input bg-surface-default" style={{ borderRadius: `var(--${name})` }} />
      <p className="mt-2 text-base font-medium">{name}</p>
      <p className="text-base text-text-secondary">{value}</p>
    </div>
  )
}

const meta = preview.meta({
  title: 'Design System/Spacing and Radius',
  // Diese Seite zeigt nur Werte, es gibt keinen Aufruf zum Kopieren
  parameters: { docs: { canvas: { sourceState: 'none' } } },
  render: () => (
    <div className="flex flex-col gap-8 p-6">
      <div className="flex flex-wrap items-end gap-8">
        {STEPS.map((step) => <SpaceBox key={step} step={step} />)}
      </div>
      <div className="flex flex-wrap gap-8">
        {RADII.map((name) => <RadiusBox key={name} name={name} />)}
      </div>
    </div>
  ),
})

export const Alle = meta.story()
