// Install: npx shadcn@latest add button
import type { ReactNode } from 'react'
import { PanelLeftIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

type TopNavProps = {
  title: string
  subtitle?: string
  logo?: ReactNode
  actions?: ReactNode
  isNavOpen?: boolean
  onToggleNav?: () => void
}

/**
 * Der Kopf jeder Seite: am Desktop Titel links und Logo rechts, am Handy das Logo über dem Titel.
 * Typ: Organismus
 * State: Controlled, ob die SideNav offen ist, hält der Aufrufer
 * Befüllung: Daten-Props (title, subtitle, isNavOpen), Slot-Props (logo, actions), Callback-Props (onToggleNav)
 * Atome: Button, Icons (lucide)
 * Zustände: Desktop · Desktop mit Knopf für die SideNav · Handy
 * @example <TopNav title="Fotos" subtitle="Alle Alben" logo={<AppLogo/>}/>
 */
export function TopNav({ title, subtitle, logo, actions, isNavOpen = true, onToggleNav }: TopNavProps) {
  return (
    <header className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b bg-card px-4 py-4 md:min-h-30 md:flex-nowrap md:px-12 md:py-6">
      {onToggleNav && (
        <Button
          variant="ghost"
          size="icon-sm"
          className="hidden md:inline-flex"
          aria-label={isNavOpen ? 'Navigation einklappen' : 'Navigation ausklappen'}
          aria-expanded={isNavOpen}
          onClick={onToggleNav}
        >
          <PanelLeftIcon />
        </Button>
      )}

      <div className="order-last w-full md:order-none md:w-auto md:flex-1">
        <h1 className="text-2xl font-semibold md:text-3xl">{title}</h1>
        {subtitle && <p className="text-base text-muted-foreground">{subtitle}</p>}
      </div>

      <div className="flex w-full items-center justify-between gap-4 md:w-auto md:flex-row-reverse">
        {logo}
        {actions && <div className="flex items-center gap-4">{actions}</div>}
      </div>
    </header>
  )
}
