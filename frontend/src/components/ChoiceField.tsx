// Install: npx shadcn@latest add field radio-group
import { useId } from 'react'
import { Field, FieldContent, FieldDescription, FieldError, FieldLabel, FieldLegend, FieldSet } from '@/components/ui/field'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

type ChoiceFieldProps = Omit<React.ComponentProps<typeof RadioGroup>, 'children'> & {
  label: string
  options: { value: string; label: string; description?: string }[]
  error?: string
}

/**
 * Eine Frage mit wenigen Antworten, die als Karten nebeneinander stehen und von denen genau eine gilt.
 * Typ: Molekül
 * State: Uncontrolled mit defaultValue oder Controlled mit value und onValueChange
 * Befüllung: Daten-Props (label, options, error), jede weitere Prop geht an die RadioGroup
 * Atome: Field, RadioGroup
 * Zustände: gewählt · nichts gewählt · mit Beschreibung · ungültig · deaktiviert
 * @example <ChoiceField label="Lieferung?" options={[{ value: 'yes', label: 'Ja' }, { value: 'no', label: 'Nein' }]}/>
 */
export function ChoiceField({ label, options, error, ...radioGroupProps }: ChoiceFieldProps) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <FieldSet className="gap-2">
      <FieldLegend variant="label">{label}</FieldLegend>

      <RadioGroup
        aria-label={label}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="sm:grid-cols-2"
        {...radioGroupProps}
      >
        {options.map((option) => (
          <FieldLabel
            key={option.value}
            htmlFor={`${id}-${option.value}`}
            className="has-[>[data-slot=field]]:rounded-sm has-[>[data-slot=field]]:border-2 border-input bg-card has-disabled:border-border has-disabled:text-disabled-text has-data-[state=checked]:border-primary has-data-[state=checked]:bg-nav-selected-bg"
          >
            <Field orientation="horizontal" className="gap-3">
              <RadioGroupItem
                id={`${id}-${option.value}`}
                value={option.value}
                aria-labelledby={`${id}-${option.value}-label`}
                aria-describedby={option.description ? `${id}-${option.value}-description` : undefined}
              />
              <FieldContent className="gap-0">
                <span id={`${id}-${option.value}-label`} className="text-lg font-medium">{option.label}</span>
                {option.description && (
                  <FieldDescription id={`${id}-${option.value}-description`}>{option.description}</FieldDescription>
                )}
              </FieldContent>
            </Field>
          </FieldLabel>
        ))}
      </RadioGroup>

      {error && <FieldError id={errorId}>{error}</FieldError>}
    </FieldSet>
  )
}
