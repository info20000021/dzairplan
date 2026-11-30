/**
 * @typedef {Object} CardProps
 * @property {'default'|'flat'|'tint'} [variant]
 * @property {React.ReactNode} [children]
 * @property {string} [className]
 */

import React from 'react'

// Design-system card. Composes the `.card` classes from index.css.
// variant: default (default) | flat | tint
// The card can contain optional media or a header.
/** @param {CardProps & React.HTMLAttributes<HTMLDivElement>} props */
export default function Card({
  variant = 'default',
  children,
  className = '',
  ...rest
}) {
  const variantClass = variant === 'flat' ? 'card--flat' : variant === 'tint' ? 'card--tint' : ''
  const classes = ['card', variantClass, className].filter(Boolean).join(' ')

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  )
}
