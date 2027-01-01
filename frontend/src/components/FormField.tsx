// Install: npx shadcn@latest add field input-group
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'

type FormFieldProps = React.ComponentProps<'input'> & {
  id: string
  label: string
  hint?: string
  error?: string
  suffix?: string
}

/**
 * Ein beschriftetes Eingabefeld mit Hinweis oder Fehlermeldung direkt darunter.
 * Typ: Molekül
 * State: Uncontrolled, den Wert hält der Browser oder die Formular-Bibliothek des Aufrufers
 * Befüllung: Daten-Props (id, label, hint, error, suffix), jede weitere Prop geht an das Input
 * Atome: Field, InputGroup
 * Zustände: leer · gefüllt · ungültig · deaktiviert · ohne Einheit
 * @example <FormField id="price" label="Preis" suffix="EUR" hint="Zum Beispiel 12,50"/>
 */
export function FormField({ id, label, hint, error, suffix, ...inputProps }: FormFieldProps) {
  const messageId = `${id}-message`

  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>

      <InputGroup>
        <InputGroupInput
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? messageId : undefined}
          {...inputProps}
        />
        {suffix && <InputGroupAddon align="inline-end">{suffix}</InputGroupAddon>}
      </InputGroup>

      {error && <FieldError id={messageId}>{error}</FieldError>}
      {!error && hint && <FieldDescription id={messageId}>{hint}</FieldDescription>}
    </Field>
  )
}
