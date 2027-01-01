import logoUrl from '@/assets/logo-taxfix.png'
import { cn } from 'cn'

type AppLogoProps = React.ComponentProps<'img'>

/**
 * Das Logo der App als Bild, für den Kopf jeder Seite.
 * Typ: Atom
 * State: Read-only, zeigt nur das Bild
 * Befüllung: Daten-Props (alt), jede weitere Prop geht an das Bild
 * Atome: keine
 * Zustände: Standard
 * @example <AppLogo/>
 */
export function AppLogo({ alt = 'Taxfix', className, ...imgProps }: AppLogoProps) {
  return (
    <img
      src={logoUrl}
      alt={alt}
      width={176}
      height={49}
      className={cn('h-auto w-36 rounded-sm bg-white md:w-44', className)}
      {...imgProps}
    />
  )
}
