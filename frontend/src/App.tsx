// Temporärer Token-Test. Später ersetzt durch Router und Pages.
export default function App() {
  return (
    <main className="min-h-screen bg-background-page p-8 text-text-primary">
      <h1 className="text-[34px] font-semibold leading-[42px]">Token-Test</h1>
      <p className="mt-2 text-text-secondary">
        Wenn der Button unten türkis ist, funktionieren die Figma-Tokens.
      </p>
      <button className="mt-6 min-h-12 rounded-md bg-action-primary px-6 font-medium text-text-on-action hover:bg-action-primary-hover">
        Weiter
      </button>
    </main>
  )
}
