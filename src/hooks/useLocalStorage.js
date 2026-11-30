import { useState, useCallback } from 'react'
import { loadJSON, saveJSON, isStorageAvailable } from '../utils/storage'

// Persistent state backed by localStorage with safe fallbacks.
// `name` is appended to the shared prefix; initial can be a value or a lazy fn.
export function useLocalStorage(name, initial) {
  const storageOk = typeof window !== 'undefined' && isStorageAvailable()
  const key = `dzairplan.${name}`
  const computeInitial = () => {
    if (storageOk) return loadJSON(key, initial)
    return initial
  }

  const [value, setValue] = useState(computeInitial)

  const set = useCallback(
    (next) => {
      const resolved = typeof next === 'function' ? next(value) : next
      setValue(resolved)
      if (storageOk) saveJSON(key, resolved)
      return resolved
    },
    [key, storageOk, value]
  )

  return [value, set]
}
