import { useEffect, useState } from 'react'

function readToken(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

// Liest eine CSS-Variable aus src/index.css und liest neu, wenn der Schalter hell/dunkel die Klasse am html-Element ändert
export function useTokenValue(name: string) {
  const [value, setValue] = useState(() => readToken(name))

  useEffect(() => {
    const observer = new MutationObserver(() => setValue(readToken(name)))
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [name])

  return value
}
