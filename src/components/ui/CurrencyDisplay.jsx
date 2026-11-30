import React from 'react'
import { formatAmount, convertDzdTo } from '../../utils/currency'

/**
 * @typedef {Object} CurrencyDisplayProps
 * @property {number} amountDzd
 * @property {boolean} [showRef]
 * @property {string} [className]
 */

/** @param {CurrencyDisplayProps & React.HTMLAttributes<HTMLSpanElement>} props */
export default function CurrencyDisplay({ amountDzd, showRef = false, className = '' }) {
  const dzd = formatAmount(amountDzd, 'DZD')

  if (!showRef) {
    return <span className={`currency ${className}`}>{dzd}</span>
  }

  const eur = convertDzdTo(amountDzd, 'EUR')
  const usd = convertDzdTo(amountDzd, 'USD')
  return (
    <span className={`currency ${className}`}>
      {dzd}
      <span className="currency__ref"> (≈ EUR {eur}, USD {usd} — estimation indicative)</span>
    </span>
  )
}
