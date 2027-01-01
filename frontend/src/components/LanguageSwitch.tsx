// Install: npx shadcn@latest add toggle-group
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

type LanguageSwitchProps = {
  languages: { value: string; label: string; name: string }[]
  value: string
  onValueChange: (value: string) => void
}

/**
 * Ein kleiner Umschalter für die Sprache der Oberfläche, eine ist immer gewählt.
 * Typ: Molekül
 * State: Controlled, die gewählte Sprache hält der Aufrufer
 * Befüllung: Daten-Props (languages, value), Callback-Props (onValueChange)
 * Atome: ToggleGroup
 * Zustände: erste Sprache gewählt · zweite Sprache gewählt
 * @example <LanguageSwitch languages={[{ value: 'de', label: 'DE', name: 'Deutsch' }]} value="de" onValueChange={setLanguage}/>
 */
export function LanguageSwitch({ languages, value, onValueChange }: LanguageSwitchProps) {
  return (
    <ToggleGroup
      type="single"
      spacing={1}
      aria-label="Sprache"
      value={value}
      // Ein Klick auf die gewählte Sprache meldet einen leeren Wert, die Wahl bleibt dann bestehen
      onValueChange={(nextValue) => nextValue && onValueChange(nextValue)}
      className="border border-input bg-card p-1.5"
    >
      {languages.map((language) => (
        <ToggleGroupItem key={language.value} value={language.value} aria-label={language.name}>
          {language.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
