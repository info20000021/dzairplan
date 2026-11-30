// Simple validation helpers for forms (no form library).
export const validators = {
  required: (value) => (value == null || String(value).trim() === '' ? 'Ce champ est requis.' : null),
  email: (value) => {
    if (!value) return null
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(String(value)) ? null : 'Adresse e-mail invalide.'
  },
  minLength: (min) => (value) => {
    if (!value) return null
    return String(value).length < min ? `Au moins ${min} caractères.` : null
  },
  positiveNumber: (value) => {
    if (value === '' || value == null) return null
    const n = Number(value)
    if (!Number.isFinite(n) || n <= 0) return 'Doit être un nombre positif.'
    return null
  },
}

// Run a list of validators against a value; return first error or null.
export function runValidators(value, rules) {
  for (const rule of rules) {
    const error = rule(value)
    if (error) return error
  }
  return null
}
