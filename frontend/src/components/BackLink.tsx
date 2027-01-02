// Install: npx shadcn@latest add button
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

type BackLinkProps = {
  to: string
  label: string
}

/**
 * Ein Verweis mit Pfeil zurück zur übergeordneten Seite.
 * Typ: Molekül
 * State: Read-only, das Ziel kennt der Aufrufer
 * Befüllung: Daten-Props (to, label)
 * Atome: Button, Link (react-router-dom)
 * Zustände: Standard
 * @example <BackLink to="/photos" label="Alle Fotos"/>
 */
export function BackLink({ to, label }: BackLinkProps) {
  return (
    <Button asChild variant="ghost" size="sm" className="self-start">
      <Link to={to}>
        <span aria-hidden>←</span>
        {label}
      </Link>
    </Button>
  )
}
