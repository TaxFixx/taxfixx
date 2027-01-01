import { NavLink } from 'react-router-dom'
import { cn } from 'cn'
import type { NavItem } from '@/components/NavItemLink'

type BottomNavProps = {
  links: NavItem[]
}

/**
 * Die Navigation am Handy: eine Leiste am unteren Rand mit höchstens fünf Hauptseiten.
 * Typ: Organismus
 * State: Read-only, welche Seite aktiv ist, weiß der NavLink aus der URL
 * Befüllung: Daten-Props (links)
 * Atome: NavLink (react-router-dom), Icons (lucide)
 * Zustände: aktiver Eintrag · deaktivierter Eintrag
 * @example <BottomNav links={[{ to: '/', label: 'Start', icon: HouseIcon }]}/>
 */
export function BottomNav({ links }: BottomNavProps) {
  const itemClasses = 'flex min-h-16 flex-col items-center justify-center gap-1 px-1 text-sm'

  return (
    <nav aria-label="Hauptnavigation" className="fixed inset-x-0 bottom-0 z-40 border-t bg-background md:hidden">
      <ul className="flex">
        {links.map((link) => {
          const content = <><link.icon aria-hidden className="size-5" />{link.label}</>

          return (
            <li key={link.to} className="flex-1">
              {link.isDisabled
                ? <span role="link" aria-disabled="true" className={cn(itemClasses, 'text-disabled-text')}>{content}</span>
                : (
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      cn(itemClasses, isActive ? 'font-medium text-primary' : 'text-muted-foreground')}
                  >
                    {content}
                  </NavLink>
                )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
