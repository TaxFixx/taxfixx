# taxfix Frontend

React, TypeScript, Vite, Tailwind CSS v4, Storybook.

## Starten

```
npm install
npm run dev          # App auf http://localhost:5173
npm run storybook    # Storybook auf http://localhost:6006
```

## Design-Tokens

Alle Farben, Radien und die Schrift stehen in `src/index.css` im Block `@theme static`.
Die Namen kommen aus Figma (Seite "01 Design System"): `action/primary` wird zu `--color-action-primary`
und damit zur Klasse `bg-action-primary`. Aenderungen immer zuerst in Figma, dann im Code.
Die Story "Tokens/Farben" in Storybook zeigt alle Farben zum Vergleich mit Figma.

## Ordner

- `src/tokens/`   Story zum Vergleich der Tokens mit Figma
- `src/components/` (folgt) Atoms, Molecules, Organisms aus Storybook
- `.storybook/`   Storybook-Konfiguration

Alias: `@` zeigt auf `src`.
