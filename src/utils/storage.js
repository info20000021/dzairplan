// Local storage utilities with safe fallbacks (private browsing, quota, disabled).
export const STORAGE_PREFIX = 'dzairplan.'

export function loadJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch (e) {
    return fallback
  }
}

export function saveJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch (e) {
    return false
  }
}

export function removeKey(key) {
  try {
    window.localStorage.removeItem(key)
    return true
  } catch (e) {
    return false
  }
}

export function isStorageAvailable() {
  try {
    const test = '__dzairplan_test__'
    window.localStorage.setItem(test, test)
    window.localStorage.removeItem(test)
    return true
  } catch (e) {
    return false
  }
}

// Hook-aware wrapper using an explicit namespaced key.
export function makeStoredStateKey(suffix) {
  return `${STORAGE_PREFIX}${suffix}`
}
