import { NavLink } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'
import { cn } from 'cn'

export type NavItem = {
  to: string
  label: string
  icon: LucideIcon
  isDisabled?: boolean
}

type NavItemLinkProps = {
  item: NavItem
  isCollapsed?: boolean
}

const ITEM_CLASSES = 'flex min-h-12 items-center gap-3 rounded-sm px-4 py-2.5 text-lg'

/**
 * Ein Eintrag einer senkrechten Navigation, der aktive ist farbig hinterlegt.
 * Typ: Molekül
 * State: Read-only, welche Seite aktiv ist, weiß der NavLink aus der URL
 * Befüllung: Daten-Props (item mit to, label, icon, isDisabled, dazu isCollapsed)
 * Atome: NavLink (react-router-dom), Icons (lucide)
 * Zustände: Standard · aktiv · deaktiviert · eingeklappt
 * @example <NavItemLink item={{ to: '/photos', label: 'Fotos', icon: ImageIcon }}/>
 */
export function NavItemLink({ item, isCollapsed = false }: NavItemLinkProps) {
  const content = isCollapsed
    ? <><item.icon aria-hidden className="size-6" /><span className="sr-only">{item.label}</span></>
    : <><span aria-hidden className="h-5 w-1 shrink-0 rounded-full group-aria-[current=page]:bg-primary" />{item.label}</>
  const layoutClasses = isCollapsed ? 'justify-center px-0' : 'pr-4'

  if (item.isDisabled) {
    return (
      <span role="link" aria-disabled="true" className={cn(ITEM_CLASSES, layoutClasses, 'text-disabled-text')}>
        {content}
      </span>
    )
  }
  return (
    <NavLink
      to={item.to}
      title={isCollapsed ? item.label : undefined}
      className={({ isActive }) =>
        cn(
          'group',
          ITEM_CLASSES,
          layoutClasses,
          isActive ? 'bg-nav-selected-bg text-md font-medium text-nav-selected-text' : 'hover:bg-accent',
        )}
    >
      {content}
    </NavLink>
  )
}
