// Central app constants: app identity, languages, currencies, routes, design tokens.
// Keep this file free of JSX (pure JS) so it can be shared by non-component code.

export const APP_NAME = 'DzairPlan'

// Bump when the geography dataset (wilayas/regions) changes shape or content.
export const GEOGRAPHY_VERSION = '1.0.0'

export const DEFAULT_LANGUAGE = 'fr'
export const FALLBACK_LANGUAGE = 'en'

export const LANGUAGES = [
  { code: 'fr', dir: 'ltr', native: 'Français' },
  { code: 'en', dir: 'ltr', native: 'English' },
  { code: 'ar', dir: 'rtl', native: 'العربية' },
]

// Currencies. DZD is the primary currency of the app. EUR/USD use approximate
// REFERENCE rates only (order of magnitude, not live exchange rates) and are
// clearly marked as reference in the UI. dZdRate = how many DZD equal 1 unit.
export const CURRENCIES = {
  DZD: { code: 'DZD', symbol: 'DA', locale: 'fr-DZ', dZdRate: 1, maxFractionDigits: 0, isReference: false },
  EUR: { code: 'EUR', symbol: '€', locale: 'fr-FR', dZdRate: 140, maxFractionDigits: 0, isReference: true },
  USD: { code: 'USD', symbol: '$', locale: 'en-US', dZdRate: 135, maxFractionDigits: 0, isReference: true },
}
export const DEFAULT_CURRENCY = 'DZD'

// App views. `path` is the hash segment used by the router (`#/path`).
// Detail routes use `#/path/:id` and are handled by parseHash().
export const ROUTES = [
  { key: 'home', path: 'home', labelKey: 'nav.home' },
  { key: 'explore', path: 'explore', labelKey: 'nav.explore' },
  { key: 'destinations', path: 'destinations', labelKey: 'nav.destinations' },
  { key: 'plan', path: 'plan', labelKey: 'nav.plan' },
  { key: 'trips', path: 'trips', labelKey: 'nav.trips' },
  { key: 'itinerary', path: 'itinerary', labelKey: 'nav.itinerary' },
  { key: 'budget', path: 'budget', labelKey: 'nav.budget' },
  { key: 'info', path: 'info', labelKey: 'nav.info' },
  { key: 'settings', path: 'settings', labelKey: 'nav.settings' },
]
export const DEFAULT_ROUTE = 'home'

// localStorage keys (namespaced so they never collide with other apps).
export const STORAGE_KEYS = {
  language: 'dzairplan.language',
  currency: 'dzairplan.currency',
  trips: 'dzairplan.trips',
  activeTrip: 'dzairplan.activeTrip',
}

// Design tokens (mirrored in CSS variables in src/styles/index.css).
export const DESIGN_TOKENS = {
  colors: {
    bg: '#FFFFFF',
    surface: '#F7F5F0',
    surfaceAlt: '#EFE9DC',
    primary: '#087443',
    primaryDark: '#065C35',
    accent: '#D9A441',
    navy: '#14324A',
    text: '#1A2430',
    muted: '#5A6675',
    border: '#E3DED2',
  },
}
