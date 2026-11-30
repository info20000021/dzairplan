/**
 * @typedef {Object} BadgeProps
 * @property {'default'|'primary'|'accent'|'success'|'danger'|'warning'|'info'} [variant]
 * @property {boolean} [dot]
 * @property {React.ReactNode} [children]
 * @property {string} [className]
 */

import React from 'react'

// Design-system badge. Composes the `.badge` (+ variants `--primary/--accent/--success/--danger/--warning/--info`)
// from index.css. Optional `.badge__dot` rendered as a small filled circle before the label.
// `variant` defaults to 'default' (bordered surface badge).
/** @param {BadgeProps & React.HTMLAttributes<HTMLSpanElement>} props */
export default function Badge({
  variant = 'default',
  dot = false,
  children,
  className = '',
  ...rest
}) {
  const variantClass = variant === 'default' ? '' : `badge--${variant}`
  const classes = ['badge', variantClass, className].filter(Boolean).join(' ')

  return (
    <span className={classes} {...rest}>
      {dot ? <span className="badge__dot" aria-hidden="true" /> : null}
      {children}
    </span>
  )
}
