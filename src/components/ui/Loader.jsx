/**
 * @typedef {Object} LoaderProps
 * @property {'sm'|'md'|'lg'} [size]
 * @property {string} [label]
 * @property {string} [className]
 */

import React from 'react'

// Design-system loader/spinner. Composes `.spinner` from index.css.
//
// Props:
//   size   'sm' | 'md' (default) | 'lg' — scales the spinner via inline style
//   label  optional accessible label (default 'Loading…')

/** @param {LoaderProps & React.HTMLAttributes<HTMLDivElement>} props */
export default function Loader({
  size = 'md',
  label = 'Loading…',
  className = '',
  ...rest
}) {
  const sizes = { sm: '0.9rem', md: '1.4rem', lg: '2rem' }
  const classes = ['spinner', className].filter(Boolean).join(' ')

  return (
    <div className={classes} style={{ width: sizes[size], height: sizes[size] }} role="status" aria-label={label} {...rest}>
      <span className="visually-hidden">{label}</span>
    </div>
  )
}
