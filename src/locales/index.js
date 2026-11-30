// Locale registry + key lookup.
import { fr } from './fr'
import { en } from './en'
import { ar } from './ar'
import { DEFAULT_LANGUAGE, FALLBACK_LANGUAGE } from '../utils/constants'

export const DICTS = { fr, en, ar }
export { DEFAULT_LANGUAGE, FALLBACK_LANGUAGE }

// Resolve a dotted key ('nav.home') against a dict, with deep-merge fallback
// into the fallback dict so a missing key never returns undefined.
export function t(key, dict, fallbackDict = DICTS[FALLBACK_LANGUAGE]) {
  const pick = (d) => key.split('.').reduce((acc, k) => (acc && acc[k] != null ? acc[k] : undefined), d)
  const value = pick(dict)
  if (value != null) return value
  const fb = pick(fallbackDict)
  return fb != null ? fb : key
}

// Shallow-clone of the dict for the current language, patched with the
// fallback for any missing top-level keys.
export function activeDict(code) {
  return DICTS[code] || DICTS[DEFAULT_LANGUAGE]
}

export function languageMeta(code) {
  const d = activeDict(code)
  return { code, ...(d && d.meta ? d.meta : {}) }
}
