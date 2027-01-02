import { useSyncExternalStore } from 'react'

// Unter 768 px gilt die Handy-Ansicht, wie bei md: in Tailwind
const MOBILE_QUERY = '(max-width: 767px)'

function subscribe(onChange: () => void) {
  const mediaQuery = window.matchMedia(MOBILE_QUERY)
  mediaQuery.addEventListener('change', onChange)
  return () => mediaQuery.removeEventListener('change', onChange)
}

export function useIsMobile() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(MOBILE_QUERY).matches, () => false)
}
