// Currency utilities — integer-cent math to avoid float errors.
// All monetary values are stored as integer minor units (e.g. centimes for DZD? DZD
// doesn't use centimes conventionally, but we store whole DZD as minor units of 1).
// Conversions DZD<->reference currencies use APPROXIMATE rates only (see constants),
// marked as reference in UI — never presented as live exchange rates or bookings.

import { CURRENCIES, DEFAULT_CURRENCY } from './constants'

// Parse a numeric amount into a safe integer minor-units value (non-negative).
// Amounts given in the currency's major unit (e.g. 1200 DZD => 1200).
export function parseMajorAmount(amount) {
  const n = Number(amount)
  if (!Number.isFinite(n) || n < 0) return 0
  return Math.max(0, Math.round(n))
}

// Format an amount (minor units, integer) using Intl.NumberFormat with fallback.
export function formatAmount(amountMinorUnits, currencyCode = DEFAULT_CURRENCY) {
  const currency = CURRENCIES[currencyCode] || CURRENCIES[DEFAULT_CURRENCY]
  let formatted = ''
  try {
    formatted = new Intl.NumberFormat(currency.locale, {
      style: 'currency',
      currency: currency.code,
      minimumFractionDigits: currency.maxFractionDigits,
      maximumFractionDigits: currency.maxFractionDigits,
    }).format(amountMinorUnits)
  } catch (e) {
    // Fallback: naive formatting with symbol.
    const sign = amountMinorUnits < 0 ? '-' : ''
    const abs = Math.abs(amountMinorUnits)
    formatted = `${sign}${currency.symbol}${abs.toLocaleString('fr-DZ')}`
  }
  return formatted
}

// Approximate conversion DZD -> reference currency (for display only).
// Not a live exchange rate — do not use for pricing or bookings.
export function convertDzdTo(amountDzd, targetCode) {
  const target = CURRENCIES[targetCode]
  if (!target || targetCode === 'DZD') return amountDzd
  return Math.round((amountDzd / target.dZdRate) * 100) / 100
}

// Human-readable estimate range in DZD, labeled estimate.
export function formatEstimateRange(minDzd, maxDzd) {
  return `${formatAmount(minDzd, 'DZD')} – ${formatAmount(maxDzd, 'DZD')} (estimation indicative)`
}

export { DEFAULT_CURRENCY }
