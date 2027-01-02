import preview from '../../.storybook/preview'
import { useTokenValue } from './useTokenValue'

// Zeigt die Schriftgrößen aus src/index.css mit ihrer Aufgabe in Figma, Seite "01 Design System".
const STYLES = [
  { role: 'Seitentitel', token: 'text-3xl', className: 'text-3xl font-semibold', weight: 600 },
  { role: 'Abschnittstitel', token: 'text-2xl', className: 'text-2xl font-semibold', weight: 600 },
  { role: 'Frage', token: 'text-1xl', className: 'text-1xl font-semibold', weight: 600 },
  { role: 'Betrag', token: 'text-xl', className: 'text-xl font-semibold', weight: 600 },
  { role: 'Fließtext', token: 'text-lg', className: 'text-lg', weight: 400 },
  { role: 'Button', token: 'text-md', className: 'text-md font-medium', weight: 500 },
  { role: 'Feldname', token: 'text-base', className: 'text-base font-medium', weight: 500 },
  { role: 'Nebentext', token: 'text-base', className: 'text-base', weight: 400 },
]

// Die Werte stehen in rem, oder als Rechnung wie calc(1.75 / 1.125), dann ist es ein Faktor der Schriftgröße
function toPixels(size: string, lineHeight: string) {
  const fontSize = parseFloat(size) * 16
  const factor = lineHeight.match(/calc\(([\d.]+) \/ ([\d.]+)\)/)
  const height = factor ? (Number(factor[1]) / Number(factor[2])) * fontSize : parseFloat(lineHeight) * 16
  return `${Math.round(fontSize)} / ${Math.round(height)} px`
}

function TypeRow({ role, token, className, weight }: (typeof STYLES)[number]) {
  const size = useTokenValue(`--${token}`)
  const lineHeight = useTokenValue(`--${token}--line-height`)
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-b border-border-subtle py-4">
      <div className="w-52">
        <p className="text-base font-medium">{role}</p>
        <p className="text-base text-text-secondary">{token} · {weight}</p>
        <p className="text-base text-text-secondary">{toPixels(size, lineHeight)}</p>
      </div>
      <p className={className}>Einfach Schritt für Schritt</p>
    </div>
  )
}

function FontName() {
  return <p className="text-base text-text-secondary">font-sans: {useTokenValue('--font-sans')}</p>
}

const meta = preview.meta({
  title: 'Design System/Typography',
  // Diese Seite zeigt nur Werte, es gibt keinen Aufruf zum Kopieren
  parameters: { docs: { canvas: { sourceState: 'none' } } },
  render: () => (
    <div className="p-6">
      <FontName />
      {STYLES.map((style) => <TypeRow key={style.role} {...style} />)}
    </div>
  ),
})

export const Alle = meta.story()
