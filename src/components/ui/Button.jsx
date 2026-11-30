/**
 * @typedef {Object} ButtonProps
 * @property {'primary'|'secondary'|'ghost'|'danger'} [variant]
 * @property {'md'|'sm'|'lg'|'block'} [size]
 * @property {boolean} [block]
 * @property {React.ElementType} [icon]
 * @property {React.ReactNode} [children]
 * @property {string} [className]
 * @property {boolean} [disabled]
 * @property {'button'|'submit'|'reset'} [type]
 */

import React from 'react'

// Design-system button. Composes the `.btn` classes from index.css.
// variant: primary | secondary | ghost | danger
// size: md (default) | sm | lg | block
// `icon` is an optional React element rendered before the label.
/** @param {ButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>} props */
export default function Button({
  variant = 'primary',
  size = 'md',
  block = false,
  icon: Icon,
  children,
  className = '',
  disabled,
  type = 'button',
  ...rest
}) {
  const sizeClass = block ? 'btn--block' : size === 'sm' ? 'btn--sm' : size === 'lg' ? 'btn--lg' : ''
  const classes = ['btn', `btn--${variant}`, sizeClass, className].filter(Boolean).join(' ')

  return (
    <button type={type} className={classes} disabled={disabled} {...rest}>
      {Icon ? <Icon size={size === 'lg' ? 18 : 16} aria-hidden="true" /> : null}
      {children != null ? children : null}
    </button>
  )
}
