// Install: npx shadcn@latest add avatar
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

function getInitials(name: string) {
  const words = name.trim().split(/\s+/)
  const last = words.length > 1 ? words[words.length - 1] : ''
  return `${words[0].charAt(0)}${last.charAt(0)}`.toUpperCase()
}

type PersonAvatarProps = Omit<React.ComponentProps<typeof Avatar>, 'children'> & {
  name: string
  imageUrl?: string
}

/**
 * Das runde Bild einer Person, ohne Bild stehen dort ihre Initialen.
 * Typ: Molekül
 * State: Read-only, zeigt nur an
 * Befüllung: Daten-Props (name, imageUrl), jede weitere Prop geht an den Avatar
 * Atome: Avatar
 * Zustände: Initialen · mit Bild · klein
 * @example <PersonAvatar name="Mia Gruber"/>
 */
export function PersonAvatar({ name, imageUrl, size = 'lg', ...avatarProps }: PersonAvatarProps) {
  return (
    <Avatar role="img" aria-label={name} size={size} {...avatarProps}>
      {imageUrl && <AvatarImage src={imageUrl} alt="" />}
      <AvatarFallback>{getInitials(name)}</AvatarFallback>
    </Avatar>
  )
}
