// Install: npx shadcn@latest add input-group
import { SearchIcon, XIcon } from 'lucide-react'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group'

type SearchFieldProps = React.ComponentProps<'input'> & {
  label: string
  onClear?: () => void
}

/**
 * Ein Eingabefeld mit Lupe, um eine Liste zu durchsuchen.
 * Typ: Molekül
 * State: Controlled mit value und onChange, ohne value hält der Browser den Text
 * Befüllung: Daten-Props (label), Callback-Props (onClear), jede weitere Prop geht an das Input
 * Atome: InputGroup, Icons (lucide)
 * Zustände: leer · gefüllt · deaktiviert
 * @example <SearchField label="Suchen" value={term} onChange={handleChange} onClear={handleClear}/>
 */
export function SearchField({ label, onClear, value, ...inputProps }: SearchFieldProps) {
  return (
    <InputGroup>
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput role="searchbox" aria-label={label} placeholder={label} value={value} {...inputProps} />
      {onClear && value && (
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-sm" aria-label="Suche leeren" onClick={onClear}>
            <XIcon />
          </InputGroupButton>
        </InputGroupAddon>
      )}
    </InputGroup>
  )
}
