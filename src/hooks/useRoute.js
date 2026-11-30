import { useState, useEffect, useCallback } from 'react'
import { parseHash, buildHash } from '../utils/router'
import { DEFAULT_ROUTE } from '../utils/constants'

// Read the current route from the hash and keep it in sync with hashchange.
// `navigate(path, id?)` writes the hash; the hashchange listener updates state.
export function useRoute() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash))

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = useCallback((path, id) => {
    window.location.hash = buildHash(path, id)
  }, [])

  // Default to the home route when the hash is empty so consumers never see undefined.
  const path = route.path || DEFAULT_ROUTE
  return { path, params: route.params || {}, navigate }
}
