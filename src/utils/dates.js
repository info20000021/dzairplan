// Date formatting helpers.
export const MONTHS_FR = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
]

export const MONTHS_AR = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر',
]

export function formatDateShort(date) {
  return date.toLocaleDateString('fr-DZ', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function formatDateLong(date, lang = 'fr') {
  const opts = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }
  return date.toLocaleDateString(lang === 'ar' ? 'ar-DZ' : 'fr-DZ', opts)
}

// Compute a simple inclusive day count between two dates.
export function daysBetween(start, end) {
  const s = new Date(start.getFullYear(), start.getMonth(), start.getDate())
  const e = new Date(end.getFullYear(), end.getMonth(), end.getDate())
  const diffMs = e.getTime() - s.getTime()
  return Math.max(0, Math.round(diffMs / 86400000))
}
