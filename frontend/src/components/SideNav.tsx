import type { ReactNode } from 'react'
import { cn } from 'cn'
import { NavItemLink, type NavItem } from '@/components/NavItemLink'

type SideNavProps = {
  links: NavItem[]
  isCollapsed?: boolean
  header?: ReactNode
  footer?: ReactNode
}

/**
 * Die Navigation am Desktop: eine Spalte links mit allen Seiten, eingeklappt nur mit Icons.
 * Typ: Organismus
 * State: Controlled, ob sie eingeklappt ist, hält der Aufrufer
 * Befüllung: Daten-Props (links, isCollapsed), Slot-Props (header, footer, eingeklappt ausgeblendet)
 * Atome: NavItemLink
 * Zustände: offen · eingeklappt · mit Kopf und Fuß
 * @example <SideNav links={[{ to: '/', label: 'Start', icon: HouseIcon }]}/>
 */
export function SideNav({ links, isCollapsed = false, header, footer }: SideNavProps) {
  return (
    <aside
      className={cn(
        'hidden min-h-svh shrink-0 flex-col gap-4 border-r bg-card p-4 md:flex',
        isCollapsed ? 'w-20' : 'w-70',
      )}
    >
      {!isCollapsed && header}
      <nav aria-label="Hauptnavigation">
        <ul className="flex flex-col gap-3">
          {links.map((link) => (
            <li key={link.to}><NavItemLink item={link} isCollapsed={isCollapsed} /></li>
          ))}
        </ul>
      </nav>
      {!isCollapsed && footer && <div className="mt-auto flex flex-col items-start gap-3">{footer}</div>}
    </aside>
  )
}
