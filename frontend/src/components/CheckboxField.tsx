// Install: npx shadcn@latest add checkbox field
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldContent, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'

type CheckboxFieldProps = React.ComponentProps<typeof Checkbox> & {
  id: string
  label: string
  hint?: string
  error?: string
}

/**
 * Eine Checkbox mit ihrer Beschriftung daneben, für eine Zustimmung oder Bestätigung.
 * Typ: Molekül
 * State: Uncontrolled mit defaultChecked oder Controlled mit checked und onCheckedChange
 * Befüllung: Daten-Props (id, label, hint, error), jede weitere Prop geht an die Checkbox
 * Atome: Checkbox, Field
 * Zustände: nicht gewählt · gewählt · deaktiviert · ungültig
 * @example <CheckboxField id="terms" label="Ich stimme zu"/>
 */
export function CheckboxField({ id, label, hint, error, disabled, ...checkboxProps }: CheckboxFieldProps) {
  const messageId = `${id}-message`

  return (
    <Field orientation="horizontal" className="gap-3">
      <Checkbox
        id={id}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? messageId : undefined}
        {...checkboxProps}
      />
      <FieldContent>
        <FieldLabel
          htmlFor={id}
          className={disabled ? 'text-lg font-normal text-disabled-text' : 'text-lg font-normal'}
        >
          {label}
        </FieldLabel>
        {error && <FieldError id={messageId}>{error}</FieldError>}
        {!error && hint && <FieldDescription id={messageId}>{hint}</FieldDescription>}
      </FieldContent>
    </Field>
  )
}
