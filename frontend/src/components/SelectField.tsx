// Install: npx shadcn@latest add field select
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

type SelectFieldProps = Omit<React.ComponentProps<typeof Select>, 'children'> & {
  id: string
  label: string
  options: { value: string; label: string }[]
  placeholder?: string
  hint?: string
  error?: string
}

/**
 * Eine beschriftete Auswahl aus einer Liste, mit Hinweis oder Fehlermeldung darunter.
 * Typ: Molekül
 * State: Uncontrolled mit defaultValue oder Controlled mit value und onValueChange
 * Befüllung: Daten-Props (id, label, options, placeholder, hint, error), jede weitere Prop geht an das Select
 * Atome: Field, Select
 * Zustände: gewählt · leer · ungültig · deaktiviert
 * @example <SelectField id="size" label="Größe" options={[{ value: 's', label: 'Klein' }]}/>
 */
export function SelectField({ id, label, options, placeholder, hint, error, ...selectProps }: SelectFieldProps) {
  const messageId = `${id}-message`

  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>

      <Select {...selectProps}>
        <SelectTrigger
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? messageId : undefined}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent position="popper">
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      {error && <FieldError id={messageId}>{error}</FieldError>}
      {!error && hint && <FieldDescription id={messageId}>{hint}</FieldDescription>}
    </Field>
  )
}
